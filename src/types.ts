export interface PropertyDetails {
  purpose?: 'venda' | 'locacao'; // Finalidade
  rent_price?: string;
  condo_price?: string;
  iptu_price?: string;
  is_package?: boolean;
  title: string; // chamadas (opcional)
  price: string;
  previousPrice?: string;
  entry_price?: string; // Ágio/entrada do repasse
  entry_label?: string; // Rótulo do valor de entrada: Ágio, Entrada ou Chaves
  installment_price?: string; // Parcela mensal do repasse
  porteiraFechada?: boolean;
  neighborhood: string;
  city: string;
  state: string;
  area: string;
  bedrooms: string;
  suites: string;
  bathrooms: string;
  parking: string;
  propertyCode: string;
  propertyType: string;
  propertySubtype: string;
  amenities: string[];
  differentials: string[];
  leisureArea: boolean | null;
  whatsapp: string;
  images?: string[];
  generated_copy?: string;
  editor_meta?: { revision: string; updatedAt: number; applyBrandKit?: boolean; step?: 1 | 2 | 3 | 4 };
}

export type TemplateId = 'modern' | 'luxury' | 'bold' | 'elegant' | 'minimalist' | 'myway' | 'repasse';
export type AspectRatioId = 'feed' | 'story';

export interface BrandKit {
  logo: string | null;
  name: string;
  creci: string;
  whatsapp: string;
  isSaved: boolean;
}

export interface TemplateOptions {
  gradientOpacity?: number; // 0 to 100
  imagePositionX?: number; // 0 to 100
  imagePositions?: Record<number, number>; // per-image index positions
  logoSize?: number; // 50 to 150
  badge?: string; // e.g. "VENDIDO", "EXCLUSIVIDADE", etc.
}

export interface TemplateProps {
  details: PropertyDetails;
  image: string | null;
  logo: string | null;
  aspectRatio?: AspectRatioId;
  brandKit?: BrandKit | null;
  options?: TemplateOptions;
  userPlan?: 'free' | 'pro';
}

export interface SavedProperty {
  id: string;
  date: string;
  details: PropertyDetails;
  selectedTemplate: TemplateId;
  aspectRatio: AspectRatioId;
  templateOptions: TemplateOptions;
  thumbnail?: string;
  pendingSync?: boolean;
  cloudRevision?: string;
}

export interface EditorDraft {
  id: string;
  revision: string;
  updatedAt: number;
  details: PropertyDetails;
  selectedTemplate: TemplateId;
  aspectRatio: AspectRatioId;
  templateOptions: TemplateOptions;
  applyBrandKit: boolean;
  step: 1 | 2 | 3 | 4;
  previewIndex: number;
  cloudRevision?: string;
}
