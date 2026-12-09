import { createClient } from "@supabase/supabase-js";
import { GoogleGenAI, ThinkingLevel } from "@google/genai";

export default async function handler(req: any, res: any) {
  // CORS Headers
  res.setHeader('Access-Control-Allow-Credentials', 'true');
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET,OPTIONS,PATCH,DELETE,POST,PUT');
  res.setHeader('Access-Control-Allow-Headers', 'X-CSRF-Token, X-Requested-With, Accept, Accept-Version, Content-Length, Content-MD5, Content-Type, Date, X-Api-Version, Authorization');

  if (req.method === 'OPTIONS') {
    res.status(200).end();
    return;
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method Not Allowed' });
  }

  try {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({ error: "Unauthorized: Missing or invalid token" });
    }

    const token = authHeader.split(" ")[1];
    const supabaseUrl = process.env.VITE_SUPABASE_URL;
    const supabaseAnonKey = process.env.VITE_SUPABASE_ANON_KEY;

    if (!supabaseUrl || !supabaseAnonKey) {
      return res.status(500).json({ error: "Supabase config missing" });
    }

    const supabase = createClient(supabaseUrl, supabaseAnonKey, {
      global: { headers: { Authorization: `Bearer ${token}` } },
      auth: { persistSession: false, autoRefreshToken: false },
    });
    const { data: { user }, error: authError } = await supabase.auth.getUser(token);
    
    if (authError || !user) {
      return res.status(401).json({ error: "Unauthorized: Invalid token" });
    }

    const { promptText, targetAudience } = req.body || {};
    if (typeof promptText !== 'string' || !promptText.trim() || promptText.length > 12_000 ||
        (targetAudience !== undefined && typeof targetAudience !== 'string')) {
      return res.status(400).json({ error: 'Informe um texto válido de até 12.000 caracteres.' });
    }

    const { data: profile } = await supabase
      .from("profiles")
      .select("plan")
      .eq("id", user.id)
      .single();

    if (targetAudience && targetAudience.includes('(Pro)')) {
      if (!profile || profile.plan !== "pro") {
        return res.status(403).json({ error: "Forbidden: Recurso exclusivo do Plano Pro." });
      }
    }

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return res.status(500).json({ error: "GEMINI_API_KEY missing" });
    }

    const ai = new GoogleGenAI({
      apiKey: apiKey,
    });

    // Usa modelo rápido com thinking mínimo para evitar demoras de ~20s em legendas curtas,
    // com fallback automático caso o modelo principal esteja indisponível.
    const candidateModels = [
      process.env.GEMINI_MODEL?.trim(),
      "gemini-3.5-flash-lite",
      "gemini-3.8-flash",
    ].filter((m, idx, arr): m is string => Boolean(m) && arr.indexOf(m) === idx);

    let captionText = "";
    let lastError: unknown = null;

    for (const model of candidateModels) {
      try {
        const response = await ai.models.generateContent({
          model,
          contents: promptText,
          config: {
            thinkingConfig: { thinkingLevel: ThinkingLevel.MINIMAL },
            maxOutputTokens: 600,
            temperature: 0.7,
          },
        });
        if (response.text && response.text.trim()) {
          captionText = response.text.trim();
          break;
        }
      } catch (err) {
        lastError = err;
        console.warn(`Falha no modelo ${model}, tentando fallback...`, err);
      }
    }

    if (!captionText) {
      throw lastError || new Error("Não foi possível gerar a legenda com a IA.");
    }

    res.status(200).json({ caption: captionText });
  } catch (error: any) {
    console.error("API error:", error);
    res.status(500).json({ error: error.message || "Erro interno na API." });
  }
}
