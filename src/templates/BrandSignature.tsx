import React from 'react';
import { BrandKit } from '../types';

interface BrandSignatureProps {
  brandKit?: BrandKit | null;
  aspectRatio?: 'feed' | 'story';
  align?: 'left' | 'center';
}

/**
 * Assinatura discreta do corretor (nome + CRECI) exibida junto ao logo.
 * Retorna null quando não há nome nem CRECI cadastrados em "Minha Marca".
 */
export function BrandSignature({ brandKit, aspectRatio, align = 'left' }: BrandSignatureProps) {
  const name = brandKit?.name?.trim();
  const creci = brandKit?.creci?.trim();
  if (!name && !creci) return null;

  const creciLabel = creci
    ? (/creci/i.test(creci) ? creci : `CRECI ${creci}`)
    : null;
  const isStory = aspectRatio === 'story';

  return (
    <div
      className={`flex flex-col ${align === 'center' ? 'items-center text-center' : 'items-start text-left'} bg-black/45 backdrop-blur-md border border-white/15 shadow-md rounded-[20px] ${isStory ? 'px-[28px] py-[14px]' : 'px-[22px] py-[10px]'} max-w-[460px]`}
    >
      {name && (
        <span className={`text-white font-bold leading-tight truncate max-w-full ${isStory ? 'text-[32px]' : 'text-[26px]'}`}>
          {name}
        </span>
      )}
      {creciLabel && (
        <span className={`text-white/85 font-medium leading-tight tracking-wide truncate max-w-full ${isStory ? 'text-[24px]' : 'text-[20px]'}`}>
          {creciLabel}
        </span>
      )}
    </div>
  );
}
