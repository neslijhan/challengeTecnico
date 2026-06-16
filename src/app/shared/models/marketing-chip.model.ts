export type MarketingChipCode = 'interest' | 'business';

export interface MarketingChipDefinition {
  code: MarketingChipCode;
  alt: string;
  iconSrc: string;
  tone: 'blue' | 'slate';
}

export const MARKETING_CHIP_CATALOG: Record<MarketingChipCode, MarketingChipDefinition> = {
  interest: {
    code: 'interest',
    alt: 'Etiqueta te puede interesar',
    iconSrc: '/svg/discount.svg',
    tone: 'blue',
  },
  business: {
    code: 'business',
    alt: 'Etiqueta de negocio',
    iconSrc: '/svg/bussiness_logo.svg',
    tone: 'slate',
  },
};
