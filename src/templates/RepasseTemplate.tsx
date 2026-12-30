import React from 'react';
import { TemplateProps } from '../types';
import { Car, MessageCircle } from 'lucide-react';
import { formatLocation, formatWhatsapp } from '../utils/formatters';
import { BrandSignature } from './BrandSignature';

/**
 * Estilo Repasse: foto dominante + painel verde-petróleo com os dois
 * números que vendem um repasse lado a lado (ágio/entrada e parcela).
 * Se só um valor estiver preenchido, ele ocupa o painel sozinho.
 */
export function RepasseTemplate({ details, image, logo, aspectRatio, brandKit, options }: TemplateProps) {
  const isStory = aspectRatio === 'story';
  const locationString = formatLocation(details.neighborhood, details.city, details.state);
  const whatsapp = formatWhatsapp(details.whatsapp || brandKit?.whatsapp);

  const entryValue = details.entry_price?.trim() || details.price?.trim() || '';
  const entryLabel = details.entry_label?.trim() || 'Ágio';
  const installmentValue = details.installment_price?.trim() || '';
  const hasEntry = Boolean(entryValue);
  const hasInstallment = Boolean(installmentValue);

  const badge = options?.badge?.trim() || 'REPASSE';
  const title = details.title?.trim() || details.propertyType?.trim() || '';

  const chips: string[] = [];
  if (details.parking?.trim()) {
    chips.push(`${details.parking} ${Number(details.parking) !== 1 ? 'vagas' : 'vaga'}`);
  }
  if (details.leisureArea) chips.push('Lazer completo');
  for (const tag of [...(details.amenities || []), ...(details.differentials || [])]) {
    if (chips.length >= 3) break;
    if (!chips.some((c) => c.toLowerCase() === tag.toLowerCase())) chips.push(tag);
  }
  const topChips = chips.slice(0, 3);

  const imagePositionX = options?.imagePositionX ?? 50;
  const pad = isStory ? 'px-[86px]' : 'px-[65px]';

  const valueBlock = (label: string, value: string, suffix?: string) => (
    <div className="flex-1 min-w-0">
      <div
        className={`font-bold uppercase tracking-[0.18em] text-[#E8B06A] ${isStory ? 'text-[30px] mb-[10px]' : 'text-[24px] mb-[8px]'}`}
      >
        {label}
      </div>
      <div
        className={`font-black text-[#FAF6EE] tracking-tight whitespace-nowrap leading-none ${isStory ? 'text-[92px]' : 'text-[76px]'}`}
      >
        {value}
        {suffix && (
          <span className={`font-semibold text-[#FAF6EE]/60 tracking-normal ${isStory ? 'text-[40px]' : 'text-[34px]'}`}>
            {suffix}
          </span>
        )}
      </div>
    </div>
  );

  return (
    <div className="relative w-full h-full bg-[#072B27] overflow-hidden shadow-lg font-sans flex flex-col" id="post-template">
      {/* Foto dominante */}
      <div className="relative flex-1 min-h-0">
        {image ? (
          <div
            className="absolute inset-0 w-full h-full"
            style={{
              backgroundImage: `url("${image?.replace(/"/g, '')}")`,
              backgroundSize: 'cover',
              backgroundPosition: `${imagePositionX}% center`,
            }}
          />
        ) : (
          <div className="absolute inset-0 bg-zinc-800 flex items-center justify-center text-zinc-500 text-[32px]">
            Sem imagem
          </div>
        )}

        {/* Degradê na base da foto para o título */}
        <div className="absolute inset-x-0 bottom-0 h-[45%] bg-gradient-to-t from-black/85 via-black/35 to-transparent" />
        <div className="absolute inset-x-0 top-0 h-[22%] bg-gradient-to-b from-black/45 to-transparent" />

        {/* Topo: selo + logo */}
        <div className={`absolute top-0 left-0 w-full flex justify-between items-start ${isStory ? 'p-[86px]' : 'p-[65px]'} z-10`}>
          <div
            className={`rounded-[540px] bg-[#E8B06A] text-[#072B27] font-black uppercase tracking-[0.14em] shadow-lg ${isStory ? 'px-[40px] py-[16px] text-[34px]' : 'px-[32px] py-[12px] text-[27px]'}`}
          >
            {badge}
          </div>
          {logo && (
            <img
              src={logo}
              alt="Logo"
              style={{ transform: `scale(${(options?.logoSize ?? 100) / 100})`, transformOrigin: 'right top' }}
              className={`object-contain ${isStory ? 'max-h-[130px]' : 'max-h-[86px]'} drop-shadow-md`}
            />
          )}
        </div>

        {/* Título sobre a base da foto */}
        {(title || locationString) && (
          <div className={`absolute bottom-0 left-0 w-full ${pad} ${isStory ? 'pb-[44px]' : 'pb-[36px]'} z-10`}>
            {title && (
              <div
                className={`font-black text-[#FAF6EE] leading-[1.05] drop-shadow-[0_3px_12px_rgba(0,0,0,0.85)] ${isStory ? 'text-[76px]' : 'text-[62px]'}`}
                style={{
                  display: '-webkit-box',
                  WebkitLineClamp: 2,
                  WebkitBoxOrient: 'vertical',
                  overflow: 'hidden',
                }}
              >
                {title}
              </div>
            )}
            {locationString && (
              <div className={`flex items-center gap-[16px] ${isStory ? 'mt-[18px]' : 'mt-[14px]'}`}>
                <div className={`bg-[#E8B06A] shrink-0 ${isStory ? 'w-[64px] h-[5px]' : 'w-[52px] h-[4px]'}`} />
                <span className={`font-semibold text-[#FAF6EE]/90 tracking-wide truncate ${isStory ? 'text-[38px]' : 'text-[30px]'}`}>
                  {locationString}
                </span>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Painel inferior */}
      <div className={`relative bg-[#072B27] ${pad} ${isStory ? 'pt-[48px] pb-[130px]' : 'pt-[40px] pb-[96px]'}`}>
        {(hasEntry || hasInstallment) && (
          <div className="flex items-stretch">
            {hasEntry && valueBlock(entryLabel, entryValue)}
            {hasEntry && hasInstallment && (
              <div className={`w-px bg-white/20 shrink-0 ${isStory ? 'mx-[44px]' : 'mx-[36px]'}`} />
            )}
            {hasInstallment && valueBlock('Parcela mensal', installmentValue, '/mês')}
          </div>
        )}

        {topChips.length > 0 && (
          <div className={`flex flex-wrap ${isStory ? 'gap-[18px] mt-[40px]' : 'gap-[14px] mt-[32px]'}`}>
            {topChips.map((chip, i) => (
              <div
                key={i}
                className={`flex items-center gap-[10px] rounded-[540px] border border-[#FAF6EE]/35 text-[#FAF6EE] font-semibold ${isStory ? 'px-[30px] py-[12px] text-[30px]' : 'px-[24px] py-[9px] text-[24px]'}`}
              >
                {i === 0 && details.parking?.trim() && (
                  <Car className={`${isStory ? 'w-[32px] h-[32px]' : 'w-[26px] h-[26px]'} text-[#E8B06A]`} />
                )}
                <span className="whitespace-nowrap">{chip}</span>
              </div>
            ))}
          </div>
        )}

        {/* Assinatura + WhatsApp */}
        <div
          className={`flex items-center justify-between gap-[24px] border-t border-white/15 ${isStory ? 'mt-[44px] pt-[36px]' : 'mt-[36px] pt-[28px]'}`}
        >
          <BrandSignature brandKit={brandKit} aspectRatio={aspectRatio} />
          {whatsapp && (
            <div
              className={`flex items-center shrink-0 ml-auto bg-[#25D366] text-[#072B27] rounded-[540px] shadow-md ${isStory ? 'gap-[16px] px-[40px] py-[20px]' : 'gap-[12px] px-[32px] py-[15px]'}`}
            >
              <MessageCircle className={`${isStory ? 'w-[40px] h-[40px]' : 'w-[32px] h-[32px]'}`} strokeWidth={2.5} />
              <span className={`font-bold tracking-wide whitespace-nowrap ${isStory ? 'text-[38px]' : 'text-[29px]'}`}>
                {whatsapp}
              </span>
            </div>
          )}
          {details.propertyCode?.trim() && !whatsapp && (
            <div className={`ml-auto text-[#FAF6EE]/80 font-bold tracking-wider ${isStory ? 'text-[32px]' : 'text-[25px]'}`}>
              Cód. {details.propertyCode}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
