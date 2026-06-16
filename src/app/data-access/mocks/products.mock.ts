import { Product } from '../../shared/models/product.model';

export const PRODUCTS_MOCK: Product[] = [
  {
    id: 'prod-001',
    slug: 'pharamol-antigripal-500mg-5mg-2mg-tableta-recubierta',
    sku: '123456',
    name: 'Pharamol Antigripal 500 mg + 5 mg + 2 mg Tableta Recubierta',
    brand: 'Pharamol',
    category: 'Farmacia',
    variantLabel: 'Sobre',
    shortDescription:
      'Alivia síntomas asociados al resfrío común y la gripe con una composición orientada a dolor, fiebre y congestión.',
    longDescription:
      'Este producto es distribuido por InRetail Pharma S.A. La información de esta ficha es referencial para el challenge técnico y busca simular una PDP de retail farmacéutico con contenido editorial extendido.',
    composition:
      'Paracetamol, fenilefrina y clorfenamina. Información demostrativa para la solución frontend.',
    contraindications:
      'No usar en caso de hipersensibilidad a alguno de sus componentes. Consultar a un profesional de salud antes de su consumo.',
    price: {
      currency: 'PEN',
      regular: {
        amount: 16.9,
      },
      promotional: {
        amount: 13.9,
        enabled: true,
        discountBadge: {
          value: 5,
          color: 'slate',
          isPercentage: true,
        },
      },
      cardExclusive: {
        amount: 11.9,
        enabled: true,
        applicableCards: ['black', 'blue'],
        discountBadge: {
          value: 20,
          color: 'blue',
          isPercentage: true,
        },
      },
    },
    images: [
      {
        id: 'img-001',
        url: '/images/products/pharamol-main.png',
        alt: 'Caja principal de Pharamol Antigripal',
        width: 960,
        height: 960,
      },
      {
        id: 'img-002',
        url: '/images/products/pharamol-sobre.svg',
        alt: 'Presentación sobre de Pharamol Antigripal',
        width: 480,
        height: 480,
      },
      {
        id: 'img-003',
        url: '/images/products/pharamol-caja.svg',
        alt: 'Presentación caja de Pharamol Antigripal',
        width: 480,
        height: 480,
      },
    ],
    variants: [
      {
        id: 'var-001',
        label: 'Sobre',
        description: 'Desde S/ 11.90',
        imageUrl: '/images/products/pharamol-sobre.svg',
      },
      {
        id: 'var-002',
        label: 'Caja',
        description: 'Desde S/ 24.90',
        imageUrl: '/images/products/pharamol-caja.svg',
      },
    ],
    relatedProductIds: ['prod-002', 'prod-003', 'prod-004', 'prod-005', 'prod-006', 'prod-007', 'prod-008'],
  },
  {
    id: 'prod-002',
    slug: 'toallitas-humedas-huggies-limpieza-cotidiana-bolsa-80-un',
    sku: 'HUG-080',
    name: 'Toallitas Húmedas Huggies Limpieza Cotidiana Bolsa 80 UN',
    brand: 'Huggies',
    category: 'Infantil',
    variantLabel: 'Bolsa 80 UN',
    shortDescription: 'Toallitas húmedas suaves para limpieza cotidiana del bebé.',
    longDescription: 'Producto relacionado usado para poblar el carrusel de cross selling.',
    price: {
      currency: 'PEN',
      regular: {
        amount: 12.9,
      },
      promotional: {
        amount: 10.9,
        enabled: true,
        discountBadge: {
          value: 8,
          color: 'slate',
        },
      },
      cardExclusive: {
        amount: 9.9,
        enabled: true,
        applicableCards: ['black', 'blue'],
        discountBadge: {
          value: 22,
          color: 'blue',
        },
      },
    },
    images: [
      {
        id: 'img-004',
        url: '/images/products/huggies.svg',
        alt: 'Paquete de toallitas húmedas Huggies',
        width: 640,
        height: 640,
      },
    ],
    variants: [
      {
        id: 'var-003',
        label: 'Bolsa 80 UN',
        description: 'Desde S/ 10.90',
        imageUrl: '/images/products/huggies.svg',
      },
    ],
    relatedProductIds: ['prod-001', 'prod-003', 'prod-004'],
    relatedCard: {
      imageUrl: '/images/products/carrusel_product.png',
      imageAlt: 'Toallitas Húmedas Huggies presentación promocional',
      hasHalfPriceSticker: true,
      chips: [
        { type: 'interest', label: 'Te puede interesar' },
        { type: 'business', label: 'Inkafarma' },
      ],
    },
  },
  {
    id: 'prod-003',
    slug: 'ibuprofeno-400mg-capsulas-blandas-10-un',
    sku: 'IBU-400',
    name: 'Ibuprofeno 400 mg Cápsulas Blandas 10 UN',
    brand: 'Genfar',
    category: 'Farmacia',
    variantLabel: 'Caja 10 UN',
    shortDescription: 'Analgésico y antiinflamatorio de uso común.',
    longDescription: 'Producto relacionado usado para poblar el carrusel de cross selling.',
    price: {
      currency: 'PEN',
      regular: {
        amount: 9.9,
      },
      promotional: {
        amount: 7.9,
        enabled: true,
        discountBadge: {
          value: 10,
          color: 'slate',
        },
      },
      cardExclusive: {
        amount: 6.9,
        enabled: true,
        applicableCards: ['black', 'blue'],
        discountBadge: {
          value: 18,
          color: 'blue',
        },
      },
    },
    images: [
      {
        id: 'img-005',
        url: '/images/products/ibuprofeno.svg',
        alt: 'Caja de ibuprofeno 400 mg',
        width: 640,
        height: 640,
      },
    ],
    variants: [
      {
        id: 'var-004',
        label: 'Caja 10 UN',
        description: 'Desde S/ 7.90',
        imageUrl: '/images/products/ibuprofeno.svg',
      },
    ],
    relatedProductIds: ['prod-001', 'prod-002', 'prod-004'],
    relatedCard: {
      imageUrl: '/images/products/carrusel_product.png',
      imageAlt: 'Producto promocional de cross selling',
      chips: [
        { type: 'interest', label: 'Te puede interesar' },
      ],
    },
  },
  {
    id: 'prod-004',
    slug: 'vitamina-c-1g-tabletas-efervescentes-20-un',
    sku: 'VIT-C-20',
    name: 'Vitamina C 1 g Tabletas Efervescentes 20 UN',
    brand: 'Redoxon',
    category: 'Bienestar',
    variantLabel: 'Tubo 20 UN',
    shortDescription: 'Suplemento de vitamina C con presentación efervescente.',
    longDescription: 'Producto relacionado usado para poblar el carrusel de cross selling.',
    price: {
      currency: 'PEN',
      regular: {
        amount: 28.9,
      },
      promotional: {
        amount: 23.9,
        enabled: true,
        discountBadge: {
          value: 12,
          color: 'slate',
        },
      },
      cardExclusive: {
        amount: 20.9,
        enabled: true,
        applicableCards: ['black', 'blue'],
        discountBadge: {
          value: 25,
          color: 'blue',
        },
      },
    },
    images: [
      {
        id: 'img-006',
        url: '/images/products/vitamina-c.svg',
        alt: 'Tubo de vitamina C efervescente',
        width: 640,
        height: 640,
      },
    ],
    variants: [
      {
        id: 'var-005',
        label: 'Tubo 20 UN',
        description: 'Desde S/ 23.90',
        imageUrl: '/images/products/vitamina-c.svg',
      },
    ],
    relatedProductIds: ['prod-001', 'prod-002', 'prod-003'],
    relatedCard: {
      imageUrl: '/images/products/carrusel_product.png',
      imageAlt: 'Producto sugerido para promociones de bienestar',
      chips: [
        { type: 'interest', label: 'Te puede interesar' },
        { type: 'business', label: 'Inkafarma' },
      ],
    },
  },
  {
    id: 'prod-005',
    slug: 'alcohol-gel-antibacterial-250ml',
    sku: 'ALG-250',
    name: 'Alcohol Gel Antibacterial 250 ml',
    brand: 'SafeHands',
    category: 'Cuidado personal',
    variantLabel: 'Frasco 250 ml',
    shortDescription: 'Gel antibacterial para higiene frecuente de manos.',
    longDescription: 'Producto relacionado usado para poblar el carrusel de cross selling.',
    price: {
      currency: 'PEN',
      regular: {
        amount: 11.9,
      },
      promotional: {
        amount: 8.9,
        enabled: true,
        discountBadge: {
          value: 6,
          color: 'slate',
        },
      },
      cardExclusive: {
        amount: 7.9,
        enabled: true,
        applicableCards: ['black', 'blue'],
        discountBadge: {
          value: 15,
          color: 'blue',
        },
      },
    },
    images: [
      {
        id: 'img-007',
        url: '/images/products/alcohol-gel.svg',
        alt: 'Frasco de alcohol gel antibacterial',
        width: 640,
        height: 640,
      },
    ],
    variants: [
      {
        id: 'var-006',
        label: 'Frasco 250 ml',
        description: 'Desde S/ 8.90',
        imageUrl: '/images/products/alcohol-gel.svg',
      },
    ],
    relatedProductIds: ['prod-001', 'prod-003', 'prod-004'],
    relatedCard: {
      imageUrl: '/images/products/carrusel_product.png',
      imageAlt: 'Producto sugerido de cuidado personal',
      chips: [
        { type: 'business', label: 'Inkafarma' },
      ],
    },
  },
  {
    id: 'prod-006',
    slug: 'protector-solar-facial-spf-50-50ml',
    sku: 'SUN-050',
    name: 'Protector Solar Facial SPF 50+ 50 ml',
    brand: 'Umbrella',
    category: 'Dermocosmética',
    variantLabel: 'Frasco 50 ml',
    shortDescription: 'Protección diaria contra rayos UVA y UVB con textura ligera.',
    longDescription: 'Producto relacionado usado para poblar el carrusel de cross selling.',
    price: {
      currency: 'PEN',
      regular: {
        amount: 64.9,
      },
      promotional: {
        amount: 58.9,
        enabled: true,
        discountBadge: {
          value: 9,
          color: 'slate',
        },
      },
      cardExclusive: {
        amount: 54.9,
        enabled: true,
        applicableCards: ['blue'],
        discountBadge: {
          value: 14,
          color: 'blue',
        },
      },
    },
    images: [
      {
        id: 'img-008',
        url: '/images/products/img (1).png',
        alt: 'Protector solar facial',
        width: 640,
        height: 640,
      },
    ],
    variants: [
      {
        id: 'var-007',
        label: 'Frasco 50 ml',
        description: 'Desde S/ 58.90',
        imageUrl: '/images/products/img (1).png',
      },
    ],
    relatedProductIds: ['prod-001', 'prod-002', 'prod-004', 'prod-007'],
    relatedCard: {
      imageUrl: '/images/products/carrusel_product.png',
      imageAlt: 'Producto dermocosmético sugerido',
      chips: [
        { type: 'interest', label: 'Te puede interesar' },
        { type: 'business', label: 'Inkafarma' },
      ],
    },
  },
  {
    id: 'prod-007',
    slug: 'shampoo-anticaspa-400ml',
    sku: 'SHA-400',
    name: 'Shampoo Anticaspa Uso Diario 400 ml',
    brand: 'Head & Shoulders',
    category: 'Cuidado personal',
    variantLabel: 'Botella 400 ml',
    shortDescription: 'Limpieza diaria con control visible de caspa y frescura prolongada.',
    longDescription: 'Producto relacionado usado para poblar el carrusel de cross selling.',
    price: {
      currency: 'PEN',
      regular: {
        amount: 24.9,
      },
      promotional: {
        amount: 21.9,
        enabled: true,
        discountBadge: {
          value: 7,
          color: 'slate',
        },
      },
      cardExclusive: {
        amount: 18.9,
        enabled: true,
        applicableCards: ['black'],
        discountBadge: {
          value: 19,
          color: 'blue',
        },
      },
    },
    images: [
      {
        id: 'img-009',
        url: '/images/products/img (2).png',
        alt: 'Shampoo anticaspa',
        width: 640,
        height: 640,
      },
    ],
    variants: [
      {
        id: 'var-008',
        label: 'Botella 400 ml',
        description: 'Desde S/ 21.90',
        imageUrl: '/images/products/img (2).png',
      },
    ],
    relatedProductIds: ['prod-001', 'prod-003', 'prod-006', 'prod-008'],
    relatedCard: {
      imageUrl: '/images/products/carrusel_product.png',
      imageAlt: 'Producto de cuidado personal sugerido',
      hasHalfPriceSticker: true,
      chips: [
        { type: 'interest', label: 'Te puede interesar' },
      ],
    },
  },
  {
    id: 'prod-008',
    slug: 'vitaminas-gomitas-multivitaminicas-60-un',
    sku: 'GUM-060',
    name: 'Gomitas Multivitamínicas 60 UN',
    brand: 'Centrum',
    category: 'Bienestar',
    variantLabel: 'Frasco 60 UN',
    shortDescription: 'Suplemento diario en gomitas con vitaminas esenciales.',
    longDescription: 'Producto relacionado usado para poblar el carrusel de cross selling.',
    price: {
      currency: 'PEN',
      regular: {
        amount: 39.9,
      },
      promotional: {
        amount: 34.9,
        enabled: true,
        discountBadge: {
          value: 11,
          color: 'slate',
        },
      },
      cardExclusive: {
        amount: 31.9,
        enabled: true,
        applicableCards: ['black', 'blue'],
        discountBadge: {
          value: 17,
          color: 'blue',
        },
      },
    },
    images: [
      {
        id: 'img-010',
        url: '/images/products/vitamina-c.svg',
        alt: 'Frasco de gomitas multivitamínicas',
        width: 640,
        height: 640,
      },
    ],
    variants: [
      {
        id: 'var-009',
        label: 'Frasco 60 UN',
        description: 'Desde S/ 34.90',
        imageUrl: '/images/products/vitamina-c.svg',
      },
    ],
    relatedProductIds: ['prod-001', 'prod-004', 'prod-006', 'prod-007'],
    relatedCard: {
      imageUrl: '/images/products/carrusel_product.png',
      imageAlt: 'Producto de bienestar sugerido',
      chips: [
        { type: 'business', label: 'Inkafarma' },
      ],
    },
  },
];
