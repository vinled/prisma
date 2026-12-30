import React, { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Check,
  ChevronDown,
  Copy,
  Download,
  ImagePlus,
  Instagram,
  LayoutTemplate,
  MoveHorizontal,
  Palette,
  Smartphone,
  Sparkles,
} from 'lucide-react';
import { PostNaMaoLogo } from './PostNaMaoLogo';

interface LandingPageProps {
  onLoginClick: () => void;
  onSignUpClick: () => void;
}

type StyleKey = 'moderno' | 'vidro' | 'editorial' | 'navy' | 'preco' | 'minimal' | 'repasse';
type FormatKey = 'feed' | 'story';

const steps = [
  {
    icon: ImagePlus,
    title: 'Adicione a foto e os dados',
    text: 'Envie uma foto direto do celular. Informe bairro, preço e os diferenciais que valorizam o imóvel.',
  },
  {
    icon: LayoutTemplate,
    title: 'Escolha o estilo e sua marca',
    text: 'Troque entre 7 layouts prontos com 1 clique. Seu logo, CRECI e WhatsApp entram automaticamente.',
  },
  {
    icon: Download,
    title: 'Baixe e publique',
    text: 'Exporte em alta resolução para Feed (4:5) ou Story (9:16) e copie a legenda gerada por IA.',
  },
];

const styleOptions: { key: StyleKey; label: string; desc: string }[] = [
  { key: 'moderno', label: '01. Moderno', desc: 'Degradê escuro + destaque laranja' },
  { key: 'vidro', label: '02. Card Vidro', desc: 'Painel translúcido flutuante' },
  { key: 'editorial', label: '03. Editorial Clean', desc: 'Base branca com tipografia limpa' },
  { key: 'navy', label: '04. Faixa Navy', desc: 'Rodapé estruturado azul marinho' },
  { key: 'preco', label: '05. Destaque Preço', desc: 'Etiqueta de valor em primeiro plano' },
  { key: 'minimal', label: '06. Minimalista', desc: 'Foto protagonista + dados discretos' },
  { key: 'repasse', label: '07. Repasse', desc: 'Ágio e parcela lado a lado' },
];

const testimonials = [
  {
    initials: 'RC',
    bg: 'bg-[#002040]',
    name: 'Rafael Campos',
    role: 'Corretor autônomo • Santos/SP',
    quote:
      '“Antes eu demorava 40 minutos no Canva para montar um único card e desistia de postar na semana corrida. Agora saio da captação e já posto no Story no carro.”',
  },
  {
    initials: 'MC',
    bg: 'bg-[#D9470E]',
    name: 'Marina Costa',
    role: 'Médio e Alto Padrão • Praia Grande/SP',
    quote:
      '“O meu feed finalmente ficou com cara profissional e padronizada. A minha logo e o CRECI entram certinho em todos os imóveis sem eu precisar alinhar nada.”',
  },
  {
    initials: 'TL',
    bg: 'bg-[#002040]',
    name: 'Thiago Lacerda',
    role: 'Imobiliária Boutique • Curitiba/PR',
    quote:
      '“A legenda com IA me destravou na hora de escrever. Eu só reviso um detalhe ou outro e mando a arte pronta no WhatsApp dos leads interessados.”',
  },
];

const questions = [
  {
    title: 'O que posso fazer no plano gratuito?',
    answer:
      "Você pode cadastrar até 5 imóveis, gerar artes ilimitadas com marca d'água para Feed e Story, aplicar sua marca e testar a criação de legendas com IA sem informar cartão de crédito.",
  },
  {
    title: 'Preciso instalar um aplicativo?',
    answer:
      'Não. O PostNaMão funciona direto no navegador do seu celular ou computador, sem ocupar espaço de armazenamento.',
  },
  {
    title: 'Posso colocar meu logo, CRECI e WhatsApp?',
    answer:
      "Sim. Em Minha Marca, cadastre seu logo, nome, CRECI e WhatsApp uma única vez para aplicar nas artes. No plano gratuito, a marca d'água PostNaMão também aparece.",
  },
  {
    title: 'A ferramenta publica automaticamente no Instagram?',
    answer:
      'Você baixa a imagem em PNG pronta na proporção certa (4:5 ou 9:16) e copia a legenda gerada. Assim você mantém controle total da sua conta do Instagram e pode enviar também no WhatsApp.',
  },
  {
    title: 'Como funciona o cancelamento do Plano Pro?',
    answer:
      "O Pro custa R$ 49,90/mês, libera imóveis e artes ilimitadas sem marca d'água e recursos Pro de selos e IA. Sem fidelidade: você pode cancelar a renovação quando quiser direto em Minha Conta.",
  },
];

const SAMPLE_CAPTION = `Pronto para morar no Boqueirão, Praia Grande!

Apartamento amplo com 105 m², 3 dormitórios (1 suíte) e 2 vagas, em condomínio completo com piscina, academia e portaria 24h.

Valor: R$ 890.000
Quer receber o vídeo completo e agendar uma visita? Chama no direct ou WhatsApp!`;

export function LandingPage({ onLoginClick, onSignUpClick }: LandingPageProps) {
  const [split, setSplit] = useState<number>(68);
  const [activeStyle, setActiveStyle] = useState<StyleKey>('moderno');
  const [activeFormat, setActiveFormat] = useState<FormatKey>('feed');
  const [copiedCaption, setCopiedCaption] = useState(false);

  const comparatorRef = useRef<HTMLDivElement | null>(null);
  const isDraggingRef = useRef(false);

  const focusRing =
    'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#002040]';
  const focusRingDark =
    'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white';
  const primaryButton =
    `inline-flex items-center justify-center gap-2.5 min-h-[52px] rounded-xl bg-[#D9470E] px-6 py-3.5 text-base font-semibold text-white shadow-[0_10px_30px_rgba(15,23,43,0.10)] transition-colors hover:bg-[#BF3D0B] cursor-pointer ${focusRing}`;

  const clampSplit = (value: number) => Math.max(0, Math.min(100, Math.round(value)));

  const updateSplitFromClientX = (clientX: number) => {
    const el = comparatorRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setSplit(clampSplit(pct));
  };

  const handleSliderKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      setSplit((prev) => clampSplit(prev - 5));
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      setSplit((prev) => clampSplit(prev + 5));
    } else if (e.key === 'Home') {
      e.preventDefault();
      setSplit(0);
    } else if (e.key === 'End') {
      e.preventDefault();
      setSplit(100);
    }
  };

  const handleCopyCaption = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(SAMPLE_CAPTION).catch(() => {});
    }
    setCopiedCaption(true);
    window.setTimeout(() => setCopiedCaption(false), 2000);
  };

  const activeStyleMeta = styleOptions.find((s) => s.key === activeStyle) ?? styleOptions[0];

  const renderStyleOverlay = () => {
    switch (activeStyle) {
      case 'vidro':
        return (
          <div className="absolute inset-0 flex flex-col justify-between p-4 text-white">
            <div className="flex items-center justify-between">
              <span className="rounded-full bg-white/85 px-2.5 py-1 text-[11px] font-bold text-[#002040] backdrop-blur-md">
                Oportunidade
              </span>
            </div>
            <div className="space-y-1.5 rounded-2xl border border-white/20 bg-[#0F172B]/75 p-4 backdrop-blur-md">
              <p className="text-[11px] font-semibold uppercase text-orange-300">
                Boqueirão • Praia Grande
              </p>
              <p className="text-2xl font-extrabold">R$ 890.000</p>
              <p className="text-xs text-slate-200">105 m² · 3 Dorms · 2 Vagas · Lazer completo</p>
              <p className="pt-1 text-[11px] text-slate-300">
                Marina Costa Imóveis • (13) 99123-4567
              </p>
            </div>
          </div>
        );

      case 'editorial':
        return (
          <div className="absolute inset-0 flex flex-col justify-end">
            <div className="space-y-1.5 border-t-4 border-[#F85818] bg-white p-4 text-[#002040] sm:p-5">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#D9470E]">
                  Boqueirão • Praia Grande
                </span>
                <span className="text-lg font-extrabold text-[#002040]">R$ 890.000</span>
              </div>
              <p className="text-xs text-[#667085]">
                105 m² · 3 Dormitórios (1 Suíte) · 2 Vagas · Andar alto
              </p>
              <p className="pt-1 text-[11px] font-semibold text-[#002040]">
                Marina Costa • CRECI 241.890-F • (13) 99123-4567
              </p>
            </div>
          </div>
        );

      case 'navy':
        return (
          <div className="absolute inset-0 flex flex-col justify-between">
            <div className="p-4">
              <span className="rounded-md bg-[#002040] px-2.5 py-1 text-[11px] font-bold uppercase text-white">
                Exclusividade
              </span>
            </div>
            <div className="space-y-1.5 bg-[#002040] p-4 text-white sm:p-5">
              <p className="text-xs font-semibold text-orange-300">Apartamento • Boqueirão</p>
              <div className="flex items-baseline justify-between gap-2">
                <p className="text-2xl font-extrabold">R$ 890.000</p>
                <span className="text-[11px] text-slate-300">105 m² · 3 Dorms</span>
              </div>
              <p className="border-t border-white/15 pt-1 text-[11px] text-slate-300">
                Marina Costa Imóveis • CRECI 241.890-F
              </p>
            </div>
          </div>
        );

      case 'preco':
        return (
          <div className="absolute inset-0 flex flex-col justify-between bg-gradient-to-t from-[#0F172B]/85 via-transparent to-transparent p-4 text-white">
            <div className="self-start rounded-xl bg-[#D9470E] px-3.5 py-2 text-white shadow-lg">
              <span className="block text-[10px] font-semibold uppercase tracking-wider opacity-90">
                Venda
              </span>
              <span className="block text-xl font-extrabold leading-tight">R$ 890.000</span>
            </div>
            <div className="space-y-1">
              <p className="text-sm font-bold">Apartamento 3 Dorms no Boqueirão</p>
              <p className="text-xs text-slate-200">
                105 m² · 1 Suíte · 2 Vagas · Piscina e Academia
              </p>
              <p className="pt-1 text-[11px] font-semibold text-orange-300">
                Marina Costa • (13) 99123-4567
              </p>
            </div>
          </div>
        );

      case 'minimal':
        return (
          <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-black/75 via-transparent to-transparent p-5 text-white">
            <div className="flex items-end justify-between gap-3">
              <div>
                <p className="text-xs uppercase tracking-widest text-white/80">
                  Boqueirão • 105 m²
                </p>
                <p className="mt-0.5 text-2xl font-bold tracking-tight">R$ 890.000</p>
              </div>
              <div className="text-right text-[11px] leading-tight text-white/85">
                <p className="font-semibold">Marina Costa</p>
                <p>CRECI 241.890-F</p>
              </div>
            </div>
          </div>
        );

      case 'repasse':
        return (
          <div className="absolute inset-0 flex flex-col justify-between">
            <div className="p-4">
              <span className="rounded-full bg-[#E8B06A] px-2.5 py-1 text-[11px] font-black uppercase tracking-wider text-[#072B27]">
                Repasse
              </span>
            </div>
            <div className="bg-[#072B27] p-4 text-[#FAF6EE] sm:p-5">
              <p className="text-sm font-extrabold">Gran Village Maracanaú</p>
              <p className="text-[11px] text-[#FAF6EE]/75">Pajuçara • Maracanaú/CE</p>
              <div className="mt-2.5 flex items-stretch gap-3 border-t border-white/15 pt-2.5">
                <div className="flex-1">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-[#E8B06A]">Ágio</p>
                  <p className="text-xl font-extrabold leading-tight">R$ 45.000</p>
                </div>
                <div className="w-px bg-white/20" />
                <div className="flex-1">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-[#E8B06A]">Parcela mensal</p>
                  <p className="text-xl font-extrabold leading-tight">
                    R$ 968<span className="text-xs font-semibold text-[#FAF6EE]/70">/mês</span>
                  </p>
                </div>
              </div>
              <p className="mt-2 border-t border-white/15 pt-2 text-[11px] text-[#FAF6EE]/80">
                Marina Costa • CRECI 241.890-F • (13) 99123-4567
              </p>
            </div>
          </div>
        );

      case 'moderno':
      default:
        return (
          <div className="absolute inset-0 flex flex-col justify-between bg-gradient-to-t from-[#0F172B]/95 via-[#0F172B]/30 to-[#0F172B]/15 p-5 text-white">
            <div className="flex justify-end">
              <span className="rounded-lg bg-[#F85818] px-2.5 py-1 text-[11px] font-bold uppercase text-white">
                Pronto para morar
              </span>
            </div>
            <div className="space-y-2">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-orange-300">
                Boqueirão • Praia Grande/SP
              </p>
              <p className="text-2xl font-extrabold leading-none">R$ 890.000</p>
              <p className="text-xs text-slate-200">105 m² · 3 Dorms · 1 Suíte · 2 Vagas</p>
              <div className="flex items-center gap-2 border-t border-white/20 pt-2">
                <span className="flex h-7 w-7 items-center justify-center rounded-md bg-white text-[10px] font-extrabold text-[#002040]">
                  MC
                </span>
                <span className="text-[11px] font-semibold">Marina Costa • CRECI 241.890-F</span>
              </div>
            </div>
          </div>
        );
    }
  };

  return (
    <div id="top" className="min-h-screen overflow-x-clip bg-[#F8FAFC] font-sans text-[#002040]">
      <a
        href="#conteudo"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-[#002040] focus:px-4 focus:py-2 focus:text-white"
      >
        Ir para o conteúdo
      </a>

      {/* ==================== STICKY HEADER ==================== */}
      <header className="sticky top-0 z-50 border-b border-[#E5E7EB] bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-2 px-4 sm:h-20 sm:px-6 lg:px-8">
          <a
            href="#top"
            aria-label="PostNaMão — Voltar ao início"
            className={`inline-flex min-h-[44px] shrink-0 items-center py-1 ${focusRing}`}
          >
            <PostNaMaoLogo forceLight className="h-8 w-auto sm:h-10" />
          </a>

          <nav aria-label="Navegação principal" className="flex shrink-0 items-center gap-1 sm:gap-3 md:gap-5">
            <a
              href="#como-funciona"
              className={`hidden min-h-[44px] items-center px-2 text-sm font-medium text-[#667085] transition-colors hover:text-[#002040] md:inline-flex ${focusRing}`}
            >
              Como funciona
            </a>
            <a
              href="#estilos"
              className={`hidden min-h-[44px] items-center px-2 text-sm font-medium text-[#667085] transition-colors hover:text-[#002040] md:inline-flex ${focusRing}`}
            >
              Estilos
            </a>
            <a
              href="#planos"
              className={`hidden min-h-[44px] items-center px-2 text-sm font-medium text-[#667085] transition-colors hover:text-[#002040] sm:inline-flex ${focusRing}`}
            >
              Planos
            </a>
            <button
              type="button"
              onClick={onLoginClick}
              className={`inline-flex min-h-[44px] cursor-pointer items-center justify-center px-2.5 text-xs font-semibold text-[#002040] transition-colors hover:text-[#D9470E] sm:px-3 sm:text-sm ${focusRing}`}
            >
              Entrar
            </button>
            <button
              type="button"
              onClick={onSignUpClick}
              className={`inline-flex min-h-[44px] cursor-pointer items-center justify-center whitespace-nowrap rounded-xl bg-[#D9470E] px-3 text-xs font-semibold text-white shadow-sm transition-colors hover:bg-[#BF3D0B] sm:px-5 sm:text-sm ${focusRing}`}
            >
              Começar grátis
            </button>
          </nav>
        </div>
      </header>

      <main id="conteudo">
        {/* ==================== HERO SECTION ==================== */}
        <section className="pb-14 pt-6 sm:pb-20 sm:pt-12 lg:pb-24 lg:pt-14">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
              {/* Coluna Esquerda: Copy + CTA */}
              <div className="space-y-4 sm:space-y-6 lg:col-span-6">
                <p className="inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-[#FFF3EC] px-3 py-1.5 text-xs font-bold uppercase tracking-wide text-[#D9470E]">
                  <span className="h-2 w-2 rounded-full bg-[#F85818]" aria-hidden="true" />
                  Feito para corretores de imóveis
                </p>

                <h1 className="text-balance text-3xl font-extrabold leading-[1.08] tracking-tight text-[#002040] sm:text-5xl lg:text-[54px]">
                  A foto do seu imóvel vira um <span className="text-[#F85818]">post pronto.</span>
                </h1>

                <p className="text-pretty max-w-xl text-base leading-relaxed text-[#667085] sm:text-lg">
                  Suba a foto do celular, preencha os dados e baixe sua arte para{' '}
                  <strong className="font-semibold text-[#002040]">Feed (4:5)</strong> ou{' '}
                  <strong className="font-semibold text-[#002040]">Story (9:16)</strong> com sua marca e CRECI em segundos.
                </p>

                <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center">
                  <button type="button" onClick={onSignUpClick} className={primaryButton}>
                    Criar meu primeiro post grátis
                    <ArrowRight className="h-5 w-5 shrink-0" aria-hidden="true" />
                  </button>

                  <div className="flex items-center justify-center gap-2 sm:justify-start">
                    <a
                      href="#como-funciona"
                      className={`inline-flex min-h-[44px] items-center justify-center rounded-xl border border-transparent px-3 text-sm font-semibold text-[#002040] transition-colors hover:border-[#E5E7EB] hover:bg-white sm:px-4 ${focusRing}`}
                    >
                      Veja como funciona
                    </a>
                    <a
                      href="#planos"
                      className={`inline-flex min-h-[44px] items-center justify-center rounded-xl px-3 text-sm font-semibold text-[#667085] transition-colors hover:text-[#002040] sm:hidden ${focusRing}`}
                    >
                      Ver planos
                    </a>
                  </div>
                </div>

                <p className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-[#667085] sm:text-sm">
                  <span className="inline-flex items-center gap-1.5">
                    <Check className="h-4 w-4 shrink-0 text-[#F85818]" aria-hidden="true" />
                    Sem cartão de crédito
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Check className="h-4 w-4 shrink-0 text-[#F85818]" aria-hidden="true" />
                    Até 5 imóveis grátis
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Check className="h-4 w-4 shrink-0 text-[#F85818]" aria-hidden="true" />
                    Celular ou computador
                  </span>
                </p>
              </div>

              {/* Coluna Direita: Comparador Interativo ANTES x DEPOIS */}
              <div className="lg:col-span-6">
                <figure className="rounded-[24px] border border-[#E5E7EB] bg-white p-3.5 shadow-[0_20px_50px_rgba(15,23,43,0.14)] sm:p-5">
                  <div className="mb-3 flex items-center justify-between gap-2 border-b border-[#E5E7EB] pb-3">
                    <div className="min-w-0">
                      <p className="truncate text-sm font-bold text-[#002040]">
                        Arraste para ver a transformação
                      </p>
                      <p className="truncate text-xs text-[#667085]">
                        Foto crua do celular → Arte com sua marca
                      </p>
                    </div>
                    <span className="inline-flex shrink-0 items-center whitespace-nowrap rounded-full bg-[#FFF3EC] px-2.5 py-1 text-xs font-semibold text-[#D9470E]">
                      Antes &amp; Depois
                    </span>
                  </div>

                  {/* Comparador 4:5 (Depois à esquerda, Antes à direita) */}
                  <div
                    ref={comparatorRef}
                    onPointerDown={(e) => {
                      if ((e.target as HTMLElement).closest('[role="slider"]')) return;
                      updateSplitFromClientX(e.clientX);
                    }}
                    onPointerMove={(e) => {
                      if (!isDraggingRef.current) return;
                      updateSplitFromClientX(e.clientX);
                    }}
                    onPointerUp={() => {
                      isDraggingRef.current = false;
                    }}
                    className="relative mx-auto aspect-[4/5] max-h-[460px] select-none overflow-hidden rounded-2xl bg-slate-200 touch-pan-y"
                  >
                    {/* CAMADA ANTES (Foto crua do celular) */}
                    <div className="absolute inset-0">
                      <img
                        src="/exemplo-imovel.jpg"
                        alt="Foto original do apartamento tirada no celular antes do PostNaMão"
                        fetchPriority="high"
                        className="h-full w-full object-cover brightness-95 saturate-75"
                      />
                      <span className="absolute right-3 top-3 rounded-lg bg-slate-900/75 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wide text-white backdrop-blur-sm">
                        Antes • Foto crua
                      </span>
                    </div>

                    {/* CAMADA DEPOIS (Post pronto PostNaMão com Marca + CRECI + WhatsApp) */}
                    <div
                      className="absolute inset-0"
                      style={{ clipPath: `inset(0 ${100 - split}% 0 0)` }}
                    >
                      <img
                        src="/exemplo-imovel.jpg"
                        alt="Post pronto gerado no PostNaMão com selo, preço, características e marca do corretor"
                        className="h-full w-full object-cover contrast-[1.06] saturate-[1.08]"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0F172B]/95 via-[#0F172B]/35 to-[#0F172B]/20" />

                      <div className="absolute left-3 top-3">
                        <span className="rounded-lg bg-[#F85818] px-2.5 py-1 text-[11px] font-bold uppercase tracking-wide text-white shadow">
                          Pronto para morar
                        </span>
                      </div>

                      <div className="absolute inset-x-0 bottom-0 space-y-2.5 p-4 text-white sm:p-5">
                        <div>
                          <p className="text-[11px] font-semibold uppercase tracking-wider text-orange-300">
                            Boqueirão • Praia Grande/SP
                          </p>
                          <p className="mt-1 text-2xl font-extrabold leading-none tracking-tight sm:text-3xl">
                            R$ 890.000
                          </p>
                        </div>

                        <div className="flex flex-wrap gap-1.5 text-[11px] font-medium">
                          <span className="rounded-md bg-white/15 px-2 py-0.5 backdrop-blur-sm">
                            105 m²
                          </span>
                          <span className="rounded-md bg-white/15 px-2 py-0.5 backdrop-blur-sm">
                            3 Dorms
                          </span>
                          <span className="rounded-md bg-white/15 px-2 py-0.5 backdrop-blur-sm">
                            1 Suíte
                          </span>
                          <span className="rounded-md bg-white/15 px-2 py-0.5 backdrop-blur-sm">
                            2 Vagas
                          </span>
                        </div>

                        <div className="flex items-center justify-between gap-2 border-t border-white/20 pt-2.5">
                          <div className="flex min-w-0 items-center gap-2">
                            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white text-xs font-extrabold text-[#002040]">
                              MC
                            </div>
                            <div className="min-w-0 leading-tight">
                              <p className="truncate text-xs font-bold text-white">
                                Marina Costa Imóveis
                              </p>
                              <p className="truncate text-[10px] text-slate-300">
                                CRECI 241.890-F • (13) 99123-4567
                              </p>
                            </div>
                          </div>
                          <span className="shrink-0 whitespace-nowrap text-[10px] font-semibold text-orange-300">
                            Feed 4:5
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Linha divisória */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-y-0 z-20 w-[3px] -translate-x-1/2 bg-white shadow-[0_0_12px_rgba(15,23,43,0.45)]"
                      style={{ left: `${split}%` }}
                    />

                    {/* Controle arrastável e acessível por teclado */}
                    <div
                      role="slider"
                      tabIndex={0}
                      aria-label="Comparar foto original e post pronto"
                      aria-valuemin={0}
                      aria-valuemax={100}
                      aria-valuenow={split}
                      onKeyDown={handleSliderKeyDown}
                      onPointerDown={(e) => {
                        isDraggingRef.current = true;
                        (e.currentTarget as HTMLDivElement).setPointerCapture(e.pointerId);
                      }}
                      onPointerUp={() => {
                        isDraggingRef.current = false;
                      }}
                      className={`absolute top-1/2 z-30 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 cursor-ew-resize items-center justify-center rounded-full border-2 border-[#002040] bg-white text-[#002040] shadow-[0_6px_18px_rgba(15,23,43,0.28)] ${focusRing}`}
                      style={{ left: `${split}%` }}
                    >
                      <MoveHorizontal className="h-5 w-5" aria-hidden="true" />
                    </div>
                  </div>

                  {/* Controles acessíveis por clique (sem exigir arrastar) */}
                  <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
                    <div
                      role="group"
                      aria-label="Atalhos de visualização antes e depois"
                      className="inline-flex rounded-xl border border-[#E5E7EB] bg-[#F8FAFC] p-1"
                    >
                      {[
                        { label: 'Foto original', value: 0 },
                        { label: 'Comparar', value: 68 },
                        { label: 'Post pronto', value: 100 },
                      ].map((preset) => {
                        const isActive =
                          (preset.value === 0 && split <= 10) ||
                          (preset.value === 100 && split >= 90) ||
                          (preset.value === 68 && split > 10 && split < 90);
                        return (
                          <button
                            key={preset.label}
                            type="button"
                            onClick={() => setSplit(preset.value)}
                            className={`min-h-[36px] cursor-pointer rounded-lg px-3 text-xs font-semibold transition-colors ${focusRing} ${
                              isActive
                                ? 'bg-white text-[#002040] shadow-sm'
                                : 'text-[#667085] hover:text-[#002040]'
                            }`}
                          >
                            {preset.label}
                          </button>
                        );
                      })}
                    </div>
                    <figcaption className="text-[11px] text-[#667085]">
                      Exemplo real com marca, CRECI e WhatsApp.
                    </figcaption>
                  </div>
                </figure>
              </div>
            </div>
          </div>
        </section>

        {/* ==================== COMO FUNCIONA (3 ETAPAS) ==================== */}
        <section
          id="como-funciona"
          className="scroll-mt-20 border-y border-[#E5E7EB] bg-white py-16 sm:py-20"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-widest text-[#D9470E]">
                Da captação à divulgação
              </p>
              <h2 className="text-balance mt-2 text-3xl font-extrabold tracking-tight text-[#002040] sm:text-4xl">
                Captou, gerou, publicou. Em 3 etapas.
              </h2>
            </div>

            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {steps.map(({ icon: Icon, title, text }, index) => (
                <article
                  key={title}
                  className="rounded-[24px] border border-[#E5E7EB] bg-[#F8FAFC] p-6 sm:p-7"
                >
                  <div className="flex items-center justify-between">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#FFF3EC] text-sm font-extrabold text-[#D9470E]">
                      0{index + 1}
                    </span>
                    <Icon className="h-6 w-6 text-[#F85818]" aria-hidden="true" />
                  </div>
                  <h3 className="mt-5 text-lg font-bold text-[#002040]">{title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#667085]">{text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ==================== VITRINE INTERATIVA: 6 ESTILOS + FEED/STORY ==================== */}
        <section id="estilos" className="scroll-mt-20 bg-[#F8FAFC] py-16 sm:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div className="max-w-2xl">
                <p className="text-xs font-bold uppercase tracking-widest text-[#D9470E]">
                  Teste agora sem criar conta
                </p>
                <h2 className="text-balance mt-2 text-3xl font-extrabold tracking-tight text-[#002040] sm:text-4xl">
                  7 estilos prontos para Feed e Story.
                </h2>
                <p className="mt-2 text-base text-[#667085]">
                  Clique nos estilos abaixo e alterne entre Feed (4:5) e Story (9:16) para ver como
                  o mesmo imóvel se adapta.
                </p>
              </div>

              <div
                role="radiogroup"
                aria-label="Formato da arte"
                className="inline-flex self-start rounded-xl border border-[#E5E7EB] bg-white p-1 md:self-auto"
              >
                {(
                  [
                    { key: 'feed', label: 'Feed (4:5)' },
                    { key: 'story', label: 'Story (9:16)' },
                  ] as const
                ).map((fmt) => {
                  const selected = activeFormat === fmt.key;
                  return (
                    <button
                      key={fmt.key}
                      type="button"
                      role="radio"
                      aria-checked={selected}
                      onClick={() => setActiveFormat(fmt.key)}
                      className={`min-h-[44px] cursor-pointer rounded-lg px-4 text-sm font-semibold transition-colors ${focusRing} ${
                        selected
                          ? 'bg-[#002040] text-white'
                          : 'text-[#667085] hover:text-[#002040]'
                      }`}
                    >
                      {fmt.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-8 grid items-start gap-8 lg:grid-cols-12">
              <div
                role="radiogroup"
                aria-label="Estilos de arte"
                className="grid grid-cols-2 gap-3 lg:col-span-5"
              >
                {styleOptions.map((opt) => {
                  const selected = activeStyle === opt.key;
                  return (
                    <button
                      key={opt.key}
                      type="button"
                      role="radio"
                      aria-checked={selected}
                      onClick={() => setActiveStyle(opt.key)}
                      className={`min-h-[76px] cursor-pointer rounded-2xl bg-white p-4 text-left transition-all ${focusRing} ${
                        selected
                          ? 'border-2 border-[#F85818] shadow-sm'
                          : 'border border-[#E5E7EB] hover:border-[#002040]/40'
                      }`}
                    >
                      <span className="block text-sm font-bold text-[#002040]">{opt.label}</span>
                      <span className="mt-0.5 block text-xs text-[#667085]">{opt.desc}</span>
                    </button>
                  );
                })}

                <div className="col-span-2 pt-3">
                  <button type="button" onClick={onSignUpClick} className={`${primaryButton} w-full text-sm`}>
                    Usar esses estilos com minhas fotos
                    <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                  </button>
                </div>
              </div>

              <div className="flex justify-center lg:col-span-7">
                <div className="w-full max-w-[420px] rounded-[28px] border border-[#E5E7EB] bg-white p-4 shadow-[0_10px_30px_rgba(15,23,43,0.10)] sm:p-5">
                  <div className="mb-3 flex items-center justify-between gap-2">
                    <span className="text-xs font-bold uppercase tracking-wide text-[#002040]">
                      Estilo: {activeStyleMeta.label.replace(/^\d+\.\s*/, '')}
                    </span>
                    <span className="whitespace-nowrap rounded-full border border-[#E5E7EB] bg-[#F8FAFC] px-2.5 py-1 text-xs font-semibold text-[#667085]">
                      {activeFormat === 'story' ? '1080 × 1920 px (Story)' : '1080 × 1350 px (Feed)'}
                    </span>
                  </div>

                  <div
                    className={`relative mx-auto overflow-hidden rounded-2xl bg-[#0F172B] transition-all duration-200 ${
                      activeFormat === 'story' ? 'aspect-[9/16] max-w-[260px]' : 'aspect-[4/5]'
                    }`}
                  >
                    <img
                      src="/exemplo-imovel.jpg"
                      alt={`Prévia interativa do estilo ${activeStyleMeta.label}`}
                      className="h-full w-full object-cover"
                    />
                    {renderStyleOverlay()}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ==================== FAIXA DARK: ROTINA + PREVIEW DA IA DE LEGENDAS ==================== */}
        <section className="bg-[#0F172B] py-16 text-white sm:py-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="grid items-center gap-10 lg:grid-cols-12">
              <div className="space-y-8 lg:col-span-7">
                <div>
                  <p className="text-xs font-bold uppercase tracking-widest text-orange-400">
                    Menos tempo no Canva, mais visitas
                  </p>
                  <h2 className="text-balance mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">
                    Uma ferramenta feita para a rotina real do corretor.
                  </h2>
                </div>

                <div className="grid gap-6 sm:grid-cols-3">
                  {[
                    {
                      icon: Smartphone,
                      title: 'Sem app pesado',
                      text: 'Abra no navegador do celular ou computador e gere sua arte logo após a visita.',
                    },
                    {
                      icon: Palette,
                      title: 'Sua marca sempre',
                      text: 'Cadastre logo, nome, CRECI e WhatsApp uma única vez e aplique em todos os imóveis.',
                    },
                    {
                      icon: Sparkles,
                      title: 'Legenda com IA',
                      text: 'Texto pronto para Instagram e WhatsApp com base nos dados reais do imóvel.',
                    },
                  ].map(({ icon: Icon, title, text }) => (
                    <article key={title} className="space-y-2.5">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-[#1D293D] text-[#F85818]">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <h3 className="text-base font-bold">{title}</h3>
                      <p className="text-sm leading-relaxed text-slate-300">{text}</p>
                    </article>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-5">
                <div className="rounded-[24px] border border-white/10 bg-[#1D293D] p-6 shadow-[0_20px_50px_rgba(0,0,0,0.28)]">
                  <div className="flex items-center justify-between gap-2 border-b border-white/10 pb-4">
                    <span className="text-xs font-bold uppercase tracking-wider text-orange-400">
                      Exemplo • Legenda gerada por IA
                    </span>
                    <span className="text-[11px] text-slate-300">Pronta em 3s</span>
                  </div>
                  <p className="mt-4 whitespace-pre-line text-sm leading-relaxed text-slate-200">
                    {SAMPLE_CAPTION}
                  </p>
                  <div className="mt-5 flex items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={handleCopyCaption}
                      className={`inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/10 px-4 text-xs font-semibold text-white transition-colors hover:bg-white/15 ${focusRingDark}`}
                    >
                      <Copy className="h-4 w-4" aria-hidden="true" />
                      <span>{copiedCaption ? 'Legenda copiada!' : 'Copiar legenda de exemplo'}</span>
                    </button>
                    <span className="text-[11px] text-slate-400">Editável antes de postar</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ==================== PROVA SOCIAL ==================== */}
        <section className="border-b border-[#E5E7EB] bg-white py-16 sm:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-widest text-[#D9470E]">
                Na prática de quem vende imóvel
              </p>
              <h2 className="text-balance mt-2 text-3xl font-extrabold tracking-tight text-[#002040] sm:text-4xl">
                Menos tempo editando, mais imóveis divulgados no dia.
              </h2>
            </div>

            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {testimonials.map((t) => (
                <figure
                  key={t.name}
                  className="flex flex-col justify-between rounded-[24px] border border-[#E5E7EB] bg-[#F8FAFC] p-6"
                >
                  <blockquote className="text-sm leading-relaxed text-[#002040]">
                    {t.quote}
                  </blockquote>
                  <figcaption className="mt-5 flex items-center gap-3 border-t border-[#E5E7EB] pt-4">
                    <div
                      aria-hidden="true"
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-xs font-bold text-white ${t.bg}`}
                    >
                      {t.initials}
                    </div>
                    <div>
                      <p className="text-sm font-bold text-[#002040]">{t.name}</p>
                      <p className="text-xs text-[#667085]">{t.role}</p>
                    </div>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        {/* ==================== PLANOS (HIERARQUIA CORRIGIDA) ==================== */}
        <section id="planos" className="scroll-mt-20 bg-[#F8FAFC] py-16 sm:py-24">
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <h2 className="text-balance text-3xl font-extrabold tracking-tight text-[#002040] sm:text-4xl">
                Comece grátis.{' '}
                <span className="text-[#667085]">Evolua para o Pro quando quiser.</span>
              </h2>
              <p className="mt-3 text-base text-[#667085]">
                Teste com um imóvel seu antes de decidir. Sem fidelidade e cancelamento em 1 clique.
              </p>
            </div>

            <div className="mt-10 grid items-stretch gap-6 md:grid-cols-2">
              {/* Card Gratuito */}
              <article className="flex flex-col justify-between rounded-[28px] border border-[#E5E7EB] bg-white p-7 sm:p-8">
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#667085]">
                    Para experimentar
                  </p>
                  <h3 className="mt-2 text-2xl font-extrabold text-[#002040]">Gratuito</h3>
                  <div className="mt-4 flex items-baseline gap-1">
                    <span className="text-4xl font-extrabold text-[#002040]">R$ 0</span>
                    <span className="text-sm text-[#667085]">/ mês</span>
                  </div>
                  <p className="mt-2 text-sm text-[#667085]">Sem cartão para criar sua conta.</p>

                  <ul className="text-pretty mt-6 space-y-3 text-sm text-[#002040]">
                    {[
                      'Até 5 imóveis salvos no painel',
                      "Artes ilimitadas com marca d'água discreta",
                      'Exportação em PNG para Feed (4:5) e Story (9:16)',
                      'Seu logo, nome, CRECI e WhatsApp nas artes',
                      'Teste da geração de legendas com inteligência artificial',
                    ].map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <Check
                          className="mt-0.5 h-5 w-5 shrink-0 text-[#002040]"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={onSignUpClick}
                  className={`mt-8 inline-flex min-h-[52px] w-full cursor-pointer items-center justify-center rounded-xl bg-[#002040] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#0F172B] ${focusRing}`}
                >
                  Começar com o gratuito
                </button>
              </article>

              {/* Card Plano Pro (Destaque Visual) */}
              <article className="relative flex flex-col justify-between rounded-[28px] border-2 border-[#F85818] bg-white p-7 shadow-[0_20px_50px_rgba(15,23,43,0.12)] sm:p-8">
                <span className="absolute -top-3.5 right-6 inline-flex items-center whitespace-nowrap rounded-full bg-[#D9470E] px-3 py-1 text-xs font-bold uppercase tracking-wide text-white shadow-sm">
                  Mais escolhido • Sem marca d&apos;água
                </span>

                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#D9470E]">
                    Para sua rotina profissional
                  </p>
                  <h3 className="mt-2 text-2xl font-extrabold text-[#002040]">Plano Pro</h3>
                  <div className="mt-4 flex items-baseline gap-1">
                    <span className="text-4xl font-extrabold text-[#002040]">R$ 49,90</span>
                    <span className="text-sm text-[#667085]">/ mês</span>
                  </div>
                  <p className="mt-2 text-sm text-[#667085]">
                    Ative dentro da sua conta quando quiser.
                  </p>

                  <ul className="text-pretty mt-6 space-y-3 text-sm text-[#002040]">
                    <li className="flex items-start gap-2.5">
                      <Check
                        className="mt-0.5 h-5 w-5 shrink-0 text-[#F85818]"
                        aria-hidden="true"
                      />
                      <span>
                        <strong>Artes 100% limpas</strong>, sem marca d&apos;água
                      </span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <Check
                        className="mt-0.5 h-5 w-5 shrink-0 text-[#F85818]"
                        aria-hidden="true"
                      />
                      <span>
                        <strong>Imóveis e exportações ilimitados</strong>
                      </span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <Check
                        className="mt-0.5 h-5 w-5 shrink-0 text-[#F85818]"
                        aria-hidden="true"
                      />
                      <span>
                        <strong>Kit de Marca automático</strong> salvo em todas as artes
                      </span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <Check
                        className="mt-0.5 h-5 w-5 shrink-0 text-[#F85818]"
                        aria-hidden="true"
                      />
                      <span>
                        <strong>IA de legendas avançadas</strong> para Instagram e WhatsApp
                      </span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <Check
                        className="mt-0.5 h-5 w-5 shrink-0 text-[#F85818]"
                        aria-hidden="true"
                      />
                      <span>Suporte direto no WhatsApp e cancelamento em 1 clique</span>
                    </li>
                  </ul>
                </div>

                <button type="button" onClick={onSignUpClick} className={`${primaryButton} mt-8 w-full text-sm`}>
                  Criar conta e conhecer o Pro
                  <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </button>
              </article>
            </div>
          </div>
        </section>

        {/* ==================== FAQ ==================== */}
        <section className="border-t border-[#E5E7EB] bg-white py-16 sm:py-20">
          <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
            <h2 className="text-balance text-2xl font-extrabold tracking-tight text-[#002040] sm:text-3xl">
              Dúvidas antes do seu primeiro post
            </h2>

            <div className="mt-8 divide-y divide-[#E5E7EB] border-y border-[#E5E7EB]">
              {questions.map(({ title, answer }) => (
                <details key={title} className="group py-4 [&_summary::-webkit-details-marker]:hidden">
                  <summary
                    className={`flex min-h-[44px] cursor-pointer list-none items-center justify-between gap-4 font-semibold text-[#002040] ${focusRing}`}
                  >
                    <span>{title}</span>
                    <ChevronDown
                      className="h-5 w-5 shrink-0 text-[#667085] transition-transform group-open:rotate-180"
                      aria-hidden="true"
                    />
                  </summary>
                  <p className="mt-3 text-sm leading-relaxed text-[#667085]">{answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* ==================== CTA FINAL ==================== */}
        <section className="bg-[#F8FAFC] py-16 sm:py-20">
          <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
            <div className="rounded-[28px] bg-[#0F172B] px-6 py-12 text-white shadow-[0_20px_50px_rgba(15,23,43,0.16)] sm:p-14">
              <h2 className="text-balance text-2xl font-extrabold tracking-tight sm:text-4xl">
                Tem uma foto de imóvel no celular agora?
              </h2>
              <p className="mx-auto mt-3 max-w-xl text-base text-slate-300">
                Transforme essa foto no seu primeiro post profissional em menos de 1 minuto.
              </p>
              <div className="mt-7">
                <button
                  type="button"
                  onClick={onSignUpClick}
                  className={`inline-flex min-h-[54px] cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#D9470E] px-7 text-base font-semibold text-white shadow-[0_10px_30px_rgba(15,23,43,0.2)] transition-colors hover:bg-[#BF3D0B] ${focusRingDark}`}
                >
                  Criar minha conta grátis
                  <ArrowRight className="h-5 w-5 shrink-0" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* ==================== FOOTER ACESSÍVEL (ALVOS >= 44px) ==================== */}
      <footer className="border-t border-[#E5E7EB] bg-white py-8">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 sm:flex-row sm:px-6 lg:px-8">
          <p className="text-center text-xs text-[#667085] sm:text-left sm:text-sm">
            © {new Date().getFullYear()} PostNaMão. Todos os direitos reservados.
          </p>
          <nav
            aria-label="Links institucionais"
            className="flex flex-col items-center gap-1 sm:flex-row sm:gap-4"
          >
            <a
              href="https://www.instagram.com/postnamaobr/"
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex min-h-[44px] items-center gap-1.5 px-2 text-sm text-[#667085] transition-colors hover:text-[#002040] ${focusRing}`}
            >
              <Instagram className="h-4 w-4 shrink-0" aria-hidden="true" />
              Fale com a gente no Instagram
            </a>
            <Link
              to="/termos"
              className={`inline-flex min-h-[44px] items-center px-2 text-sm text-[#667085] transition-colors hover:text-[#002040] ${focusRing}`}
            >
              Termos de Uso
            </Link>
            <Link
              to="/privacidade"
              className={`inline-flex min-h-[44px] items-center px-2 text-sm text-[#667085] transition-colors hover:text-[#002040] ${focusRing}`}
            >
              Política de Privacidade
            </Link>
          </nav>
        </div>
      </footer>
    </div>
  );
}
