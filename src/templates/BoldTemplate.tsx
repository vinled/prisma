import React from 'react';
import { PriceDisplay } from './PriceDisplay';
import { TemplateProps } from '../types';
import { BedDouble, Bath, Car, Maximize, MapPin, Sparkles } from 'lucide-react';
import { formatLocation, formatWhatsapp } from '../utils/formatters';
import { BrandSignature } from './BrandSignature';

export function BoldTemplate({ details, image, logo, aspectRatio, brandKit, options }: TemplateProps) {
  const locationString = formatLocation(details.neighborhood, details.city, details.state);
  const whatsapp = formatWhatsapp(details.whatsapp || brandKit?.whatsapp);
  
  const allTags = [...(details.amenities || []), ...(details.differentials || [])];
  const topTags = allTags.slice(0, 5);
  const tagsString = topTags.join(' • ');

  const primaryColor = '#ef4444';
  
  // Options
  const imagePositionX = options?.imagePositionX ?? 50;
  const gradientOpacity = options?.gradientOpacity ?? 90;
  const opacityRatio = gradientOpacity / 100;

  return (
    <div className="relative w-full h-full bg-black overflow-hidden shadow-lg font-sans" id="post-template">
      {/* Background Image */}
      {image ? (
        <img 
          src={image} 
          alt="Imóvel" 
          className="absolute inset-0 w-full h-full object-cover opacity-90 saturate-150 contrast-125" 
          style={{ objectPosition: `${imagePositionX}% center` }}
        />
      ) : (
        <div className="absolute inset-0 bg-gray-900 flex items-center justify-center text-gray-700">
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


      {/* Main Gradient (max 45% of height) */}
      <div 
        className="absolute bottom-0 left-0 w-full h-[45%] bg-gradient-to-t from-black to-transparent pointer-events-none" 
        style={{ opacity: opacityRatio }}
      />

      {/* Top Bar with Logo & Contato */}
      <div className="absolute top-0 left-0 w-full p-[65px] flex justify-between items-start z-10">
        <div className="flex flex-col items-start gap-[16px]">
          {logo && (
            <div className="bg-black/60 backdrop-blur-md p-[32px] rounded-[32px] border border-white/10 shadow-2xl max-w-[324px] max-h-[130px] flex items-center justify-center">
              <img src={logo} alt="Logo" className="object-contain max-h-[86px]" style={{ transform: `scale(${(options?.logoSize ?? 100) / 100})`, transformOrigin: 'center' }} />
            </div>
          )}
          <BrandSignature brandKit={brandKit} aspectRatio={aspectRatio} />
        </div>
        {whatsapp?.trim() && (
          <div 
            className="text-white font-black px-[43px] py-[27px] rounded-[27px] shadow-2xl tracking-widest text-[43px]"
            style={{ backgroundColor: primaryColor }}
          >
            {whatsapp}
          </div>
        )}
      </div>

      {/* Bottom Content Area */}
      <div className="absolute bottom-0 left-0 w-full text-white z-10">
        <div className={`${aspectRatio === 'story' ? 'px-12 pb-6' : 'px-[54px] pb-2'}`}>
          {(details.title?.trim() || (details.porteiraFechada && options?.badge !== 'PORTEIRA FECHADA')) && (
            <div className="flex flex-wrap items-center gap-[16px] mb-[22px]">
              {details.title?.trim() && (
                <div className={`bg-[#FFD700] text-black rounded-[4px] uppercase font-black tracking-wider drop-shadow-md ${aspectRatio === 'story' ? 'px-[43px] py-[16px] text-[49px]' : 'px-[22px] py-1 text-[27px]'}`}>
                  {details.title}
                </div>
              )}
              {details.porteiraFechada && options?.badge !== 'PORTEIRA FECHADA' && (
                <div className={`bg-white text-black rounded-[4px] uppercase font-black tracking-wider drop-shadow-md flex items-center gap-[10px] ${aspectRatio === 'story' ? 'px-[36px] py-[16px] text-[43px]' : 'px-[20px] py-1 text-[24px]'}`}>
                  <Sparkles className={`${aspectRatio === 'story' ? 'w-[36px] h-[36px]' : 'w-[22px] h-[22px]'} text-amber-500`} />
                  <span>Porteira Fechada</span>
                </div>
              )}
            </div>
          )}
          
          <PriceDisplay details={details} aspectRatio={aspectRatio} baseSizeClassName={`whitespace-nowrap ${aspectRatio === 'story' ? 'text-7xl mb-[32px]' : 'text-[86px] mb-[16px]'} font-[900] text-white text-left tracking-tight drop-shadow-lg`} />

          {locationString && (
            <div className={`flex items-center text-white font-bold drop-shadow-[0_2px_8px_rgba(0,0,0,0.95)] ${aspectRatio === 'story' ? 'mb-[32px]' : 'mb-[16px]'}`}>
              <MapPin className={`${aspectRatio === 'story' ? 'w-[49px] h-[49px] mr-[22px]' : 'w-[36px] h-[36px] mr-[10px]'} text-amber-400 shrink-0`} />
              <span className={`${aspectRatio === 'story' ? 'text-[59px]' : 'text-[32px]'}`}>{locationString}</span>
            </div>
          )}
          
          {tagsString && (
            <div className={`text-white font-semibold drop-shadow-[0_2px_6px_rgba(0,0,0,0.95)] ${aspectRatio === 'story' ? 'text-[49px]' : 'text-[30px]'} leading-snug max-w-[90%] mb-[32px]`}>
              + {tagsString}
            </div>
          )}
        </div>

        {/* Features Row */}
        <div className={`flex justify-start gap-[54px] items-center ${aspectRatio === 'story' ? 'pb-12 px-12' : 'pb-6 px-[54px]'}`}>
          {details.area?.trim() && (
            <div className="flex flex-col items-start">
              <Maximize className={`${aspectRatio === 'story' ? 'w-[54px] h-[54px] mb-[16px]' : 'w-[32px] h-[32px] mb-[9px]'} text-white drop-shadow`} strokeWidth={2.5} />
              <span className={`font-extrabold ${aspectRatio === 'story' ? 'text-[43px]' : 'text-[30px]'} drop-shadow-[0_2px_6px_rgba(0,0,0,0.9)]`}>{details.area} m²</span>
            </div>
          )}
          {details.bedrooms?.trim() && (
            <div className="flex flex-col items-start">
              <BedDouble className={`${aspectRatio === 'story' ? 'w-[54px] h-[54px] mb-[16px]' : 'w-[32px] h-[32px] mb-[9px]'} text-white drop-shadow`} strokeWidth={2.5} />
              <span className={`font-extrabold ${aspectRatio === 'story' ? 'text-[43px]' : 'text-[30px]'} drop-shadow-[0_2px_6px_rgba(0,0,0,0.9)]`}>{details.bedrooms} {Number(details.bedrooms) !== 1 ? 'Dorms' : 'Dorm'}</span>
            </div>
          )}
          {details.suites?.trim() && (
            <div className="flex flex-col items-start">
              <Bath className={`${aspectRatio === 'story' ? 'w-[54px] h-[54px] mb-[16px]' : 'w-[32px] h-[32px] mb-[9px]'} text-white drop-shadow`} strokeWidth={2.5} />
              <span className={`font-extrabold ${aspectRatio === 'story' ? 'text-[43px]' : 'text-[30px]'} drop-shadow-[0_2px_6px_rgba(0,0,0,0.9)]`}>{details.suites} {Number(details.suites) !== 1 ? 'Suítes' : 'Suíte'}</span>
            </div>
          )}
          {details.parking?.trim() && (
            <div className="flex flex-col items-start">
              <Car className={`${aspectRatio === 'story' ? 'w-[54px] h-[54px] mb-[16px]' : 'w-[32px] h-[32px] mb-[9px]'} text-white drop-shadow`} strokeWidth={2.5} />
              <span className={`font-extrabold ${aspectRatio === 'story' ? 'text-[43px]' : 'text-[30px]'} drop-shadow-[0_2px_6px_rgba(0,0,0,0.9)]`}>{details.parking} {Number(details.parking) !== 1 ? 'Vagas' : 'Vaga'}</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
