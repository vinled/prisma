export function formatLocation(neighborhood: string, city: string, state: string): string {
  const parts = [];
  if (neighborhood) parts.push(neighborhood);
  
  const cityState = [];
  if (city) cityState.push(city);
  if (state) cityState.push(state);
  
  if (cityState.length > 0) {
    parts.push(cityState.join('/'));
  }
  
  return parts.join(' • ');
}

/**
 * Formata um WhatsApp brasileiro como (DD) 9XXXX-XXXX (celular)
 * ou (DD) XXXX-XXXX (fixo). Aceita número com ou sem o DDI 55.
 * Retorna '' para entrada vazia e o texto original aparado quando
 * o número não tem 10/11 dígitos (ex.: internacional), sem mutilar.
 */
export function formatWhatsapp(raw?: string | null): string {
  const trimmed = (raw || '').trim();
  if (!trimmed) return '';
  if (trimmed.startsWith('+') && !trimmed.startsWith('+55')) return trimmed;
  let digits = trimmed.replace(/\D/g, '');
  if ((digits.length === 12 || digits.length === 13) && digits.startsWith('55')) {
    digits = digits.slice(2);
  }
  if (digits.length === 11) {
    return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7)}`;
  }
  if (digits.length === 10) {
    return `(${digits.slice(0, 2)}) ${digits.slice(2, 6)}-${digits.slice(6)}`;
  }
  return trimmed;
}
