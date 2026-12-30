import React from 'react';
import { PriceDisplay } from './PriceDisplay';
import { TemplateProps } from '../types';
import { BedDouble, Bath, Car, Maximize, MapPin, MessageCircle, Sparkles } from 'lucide-react';
import { formatLocation, formatWhatsapp } from '../utils/formatters';
import { BrandSignature } from './BrandSignature';

export function ModernTemplate({ details, image, logo, aspectRatio, brandKit, options }: TemplateProps) {
  const locationString = formatLocation(details.neighborhood, details.city, details.state);
  const whatsapp = formatWhatsapp(details.whatsapp || brandKit?.whatsapp);
  
  const allTags = [...(details.amenities || []), ...(details.differentials || [])];
  const topTags = allTags.slice(0, 5);
  const tagsString = topTags.join(' • ');

  const primaryColor = '#2563eb';

  const gradientOpacity = options?.gradientOpacity ?? 60;
  const imagePositionX = options?.imagePositionX ?? 50;
  const opacityRatio = gradientOpacity / 100;

  // Features prioritization
  const features = [];
  if (details.area?.trim()) features.push({ icon: Maximize, label: `${details.area} m²` });
  if (details.bedrooms?.trim()) features.push({ icon: BedDouble, label: `${details.bedrooms} ${Number(details.bedrooms) !== 1 ? 'Dorms' : 'Dorm'}` });
  if (details.suites?.trim()) {
    features.push({ icon: Bath, label: `${details.suites} ${Number(details.suites) !== 1 ? 'Suítes' : 'Suíte'}` });
  } else if (details.bathrooms?.trim()) {
    features.push({ icon: Bath, label: `${details.bathrooms} ${Number(details.bathrooms) !== 1 ? 'Banhs' : 'Banh'}` });
  }
  if (details.parking?.trim()) features.push({ icon: Car, label: `${details.parking} ${Number(details.parking) !== 1 ? 'Vagas' : 'Vaga'}` });

  return (
    <div className="relative w-full h-full bg-zinc-900 overflow-hidden shadow-lg font-sans" id="post-template">
      {/* Background Image */}
      {image ? (
        <div 
          className="absolute inset-0 w-full h-full" 
          style={{ 
            backgroundImage: `url("${image?.replace(/\"/g, '')}")`, 
            backgroundSize: 'cover', 
            backgroundPosition: `${imagePositionX}% center` 
          }}
        />
      ) : (
        <div className="absolute inset-0 bg-zinc-800 flex items-center justify-center text-zinc-600">
          Sem imagem
        </div>
      )}
      {/* Badge de Oportunidade/Vendido */}
      {options?.badge && (
        <div 
          className="absolute left-0 z-[15] flex items-center justify-center"
          style={{ 
             top: aspectRatio === 'story' ? '280px' : '200px'
          }}
        >
          <div className="relative inline-flex items-center justify-center shadow-[0_4px_10px_rgba(0,0,0,0.4)]">
              <svg xmlns="http://www.w3.org/2000/svg" className="absolute inset-0 w-full h-full" preserveAspectRatio="none">
                <rect 
                  width="100%" 
                  height="100%" 
                  rx="0"
                  fill={
                    options.badge === 'VENDIDO' ? '#dc2626' : 
                    options.badge === 'EXCLUSIVIDADE' ? '#d97706' : 
                    options.badge === 'BAIXOU O VALOR' ? '#16a34a' : 
                    options.badge === 'OPORTUNIDADE' ? '#2563eb' : 
                    options.badge === 'PORTEIRA FECHADA' ? '#d97706' : '#2563eb'
                  }
                />
              </svg>
              <span 
                className="relative z-10 font-black tracking-widest text-white whitespace-nowrap"
                style={{
                  fontFamily: '"Montserrat", sans-serif',
                  fontSize: aspectRatio === 'story' ? '38px' : '28px',
                  padding: aspectRatio === 'story' ? '16px 24px' : '12px 18px',
                  textTransform: 'uppercase'
                }}
              >
                {options.badge}
              </span>
          </div>
        </div>
      )}


      {/* Gradients for text legibility */}
      <div 
        className="absolute inset-0 bg-gradient-to-b from-black via-transparent to-transparent h-1/3" 
        style={{ opacity: opacityRatio * 0.7 }}
      />
      <div 
        className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black via-black to-transparent h-2/3" 
        style={{ opacity: opacityRatio * 1.5 }}
      />

      {/* Top Bar: Logo & WhatsApp */}
      <div className={`absolute top-0 left-0 w-full flex justify-between items-start ${aspectRatio === 'story' ? 'p-[86px]' : 'p-[65px]'} z-10`}>
        <div className="flex flex-col items-start gap-[16px]">
          {logo && (
            <img src={logo} alt="Logo" style={{ transform: `scale(${(options?.logoSize ?? 100) / 100})`, transformOrigin: 'left top' }} className={`object-contain ${aspectRatio === 'story' ? 'max-h-[130px]' : 'max-h-[86px]'} drop-shadow-md`} />
          )}
          <BrandSignature brandKit={brandKit} aspectRatio={aspectRatio} />
        </div>
        
        {whatsapp?.trim() && (
          <div className={`flex items-center space-x-[16px] bg-black/30 backdrop-blur-md ${aspectRatio === 'story' ? 'px-[43px] py-[22px]' : 'px-[32px] py-[16px]'} rounded-[540px] text-white border border-white/10 shadow-sm`}>
            <MessageCircle className={`${aspectRatio === 'story' ? 'w-[43px] h-[43px]' : 'w-[32px] h-[32px]'} text-green-400`} />
            <span className={`font-medium ${aspectRatio === 'story' ? 'text-[43px]' : 'text-[27px]'} tracking-wide whitespace-nowrap`}>{whatsapp}</span>
          </div>
        )}
      </div>

      {/* Bottom Content */}
      <div className={`absolute bottom-0 left-0 w-full flex flex-col ${aspectRatio === 'story' ? 'p-[86px] gap-[43px]' : 'p-[65px] gap-[32px]'} z-10`}>
        
        {/* Chamada & Selos */}
        {(details.title?.trim() || (details.porteiraFechada && options?.badge !== 'PORTEIRA FECHADA')) && (
          <div className="flex flex-wrap items-center gap-[14px] self-start">
            {details.title?.trim() && (
              <div 
                className={`rounded-[540px] ${aspectRatio === 'story' ? 'px-[43px] py-[16px] text-[32px]' : 'px-[32px] py-[11px] text-[22px]'} font-bold tracking-widest uppercase text-white shadow-sm`}
                style={{ backgroundColor: primaryColor }}
              >
                {details.title}
              </div>
            )}
            {details.porteiraFechada && options?.badge !== 'PORTEIRA FECHADA' && (
              <div 
                className={`rounded-[540px] ${aspectRatio === 'story' ? 'px-[36px] py-[14px] text-[26px]' : 'px-[26px] py-[9px] text-[19px]'} font-black tracking-wider uppercase text-amber-300 bg-black/60 backdrop-blur-md border border-amber-400/50 shadow-lg flex items-center gap-[8px]`}
              >
                <Sparkles className={`${aspectRatio === 'story' ? 'w-[26px] h-[26px]' : 'w-[18px] h-[18px]'} text-amber-400`} />
                <span>Porteira Fechada</span>
              </div>
            )}
          </div>
        )}

        {/* Location & Price */}
        <div className="flex flex-col gap-[11px]">
          {locationString && (
            <div className={`flex items-center text-white ${aspectRatio === 'story' ? 'text-[49px] mb-[11px]' : 'text-[32px]'} drop-shadow-[0_2px_6px_rgba(0,0,0,0.9)]`}>
              <MapPin className={`${aspectRatio === 'story' ? 'w-[43px] h-[43px]' : 'w-[32px] h-[32px]'} mr-[16px] text-amber-400 opacity-100 shrink-0`} />
              <span className="text-white font-bold tracking-wide truncate">{locationString}</span>
            </div>
          )}
          <PriceDisplay details={details} aspectRatio={aspectRatio} baseSizeClassName={`whitespace-nowrap ${aspectRatio === 'story' ? 'text-[108px] mb-[11px]' : 'text-[86px]'} font-black text-white tracking-tighter drop-shadow-[0_4px_16px_rgba(0,0,0,0.9)]`} />
        </div>

        {/* Features Row */}
        {features.length > 0 && (
          <div className={`flex flex-wrap items-center ${aspectRatio === 'story' ? 'gap-[54px] mt-[11px]' : 'gap-[43px]'} text-white`}>
            {features.slice(0, 4).map((feat, i) => (
              <div key={i} className="flex items-center space-x-[16px]">
                <feat.icon className={`${aspectRatio === 'story' ? 'w-[54px] h-[54px]' : 'w-[43px] h-[43px]'} text-white opacity-90 drop-shadow`} strokeWidth={2.5} />
                <span className={`whitespace-nowrap ${aspectRatio === 'story' ? 'text-[49px]' : 'text-[32px]'} font-bold drop-shadow-[0_2px_6px_rgba(0,0,0,0.9)]`}>{feat.label}</span>
              </div>
            ))}
          </div>
        )}

        {/* Differentials & Code */}
        <div className={`flex justify-between items-end ${aspectRatio === 'story' ? 'mt-[32px]' : 'mt-[22px]'}`}>
          {tagsString && (
            <div className={`${aspectRatio === 'story' ? 'text-[49px]' : 'text-[27px]'} font-bold text-gray-300 max-w-[75%] leading-relaxed`}>
              {tagsString}
            </div>
          )}
          
          {details.propertyCode?.trim() && (
            <div className={`${aspectRatio === 'story' ? 'text-[43px]' : 'text-[22px]'} text-white font-bold font-[Arial] tracking-wider ml-auto`}>
              Cód. {details.propertyCode}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
