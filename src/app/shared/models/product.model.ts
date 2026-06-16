import { PaymentCardCode } from './payment-card.model';

export interface Product {
  id: string;
  slug: string;
  sku: string;
  name: string;
  brand: string;
  category: string;
  variantLabel: string;
  shortDescription: string;
  longDescription: string;
  composition?: string;
  contraindications?: string;
  price: ProductPrice;
  images: ProductImage[];
  variants: ProductVariant[];
  relatedProductIds: string[];
  relatedCard?: RelatedProductCard;
}

export interface ProductPrice {
  currency: 'PEN';
  regular: ProductPriceEntry;
  promotional?: ProductPriceEntry;
  cardExclusive?: ProductPriceEntry;
}

export interface ProductPriceEntry {
  amount: number;
  enabled?: boolean;
  compareAtAmount?: number;
  discountBadge?: ProductPriceBadge;
  applicableCards?: PaymentCardCode[];
}

export interface ProductPriceBadge {
  value: number;
  color: 'slate' | 'blue';
  isPercentage?: boolean;
}

export interface ProductImage {
  id: string;
  url: string;
  alt: string;
  width: number;
  height: number;
}

export interface ProductVariant {
  id: string;
  label: string;
  description?: string;
  imageUrl?: string;
}

export interface RelatedProductCard {
  imageUrl?: string;
  imageAlt?: string;
  chips?: ProductMarketingChip[];
  hasHalfPriceSticker?: boolean;
}

export interface ProductMarketingChip {
  type: 'interest' | 'business';
  label: string;
}

export function getPrimaryPriceEntry(price: ProductPrice): ProductPriceEntry {
  if (price.cardExclusive && price.cardExclusive.enabled !== false) {
    return price.cardExclusive;
  }

  if (price.promotional && price.promotional.enabled !== false) {
    return price.promotional;
  }

  return price.regular;
}

export function getPrimaryPriceValue(price: ProductPrice): number {
  return getPrimaryPriceEntry(price).amount;
}
