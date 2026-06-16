export type PaymentCardCode = string;

export interface PaymentCardDefinition {
  code: PaymentCardCode;
  label: string;
  alt: string;
  iconSrc: string;
  width: number;
  height: number;
}

export const PAYMENT_CARD_CATALOG: Record<string, PaymentCardDefinition> = {
  black: {
    code: 'black',
    label: 'Tarjeta negra',
    alt: 'Tarjeta negra aplicable',
    iconSrc: '/svg/card-black.svg',
    width: 20,
    height: 20,
  },
  blue: {
    code: 'blue',
    label: 'Tarjeta azul',
    alt: 'Tarjeta azul aplicable',
    iconSrc: '/svg/card-blue.svg',
    width: 20,
    height: 20,
  },
};
