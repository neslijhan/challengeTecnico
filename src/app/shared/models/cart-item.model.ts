import { PaymentCardCode } from './payment-card.model';

export interface CartItem {
  productId: string;
  slug: string;
  name: string;
  sku: string;
  variantId: string;
  variantLabel: string;
  quantity: number;
  unitPrice: number;
  regularUnitPrice: number;
  applicableCards?: PaymentCardCode[];
  imageUrl: string;
}
