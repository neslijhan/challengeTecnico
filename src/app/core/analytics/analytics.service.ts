import { Injectable } from '@angular/core';

import { Product, ProductVariant, getPrimaryPriceValue } from '../../shared/models/product.model';
import { DataLayerAdapter } from './data-layer.adapter';

@Injectable({
  providedIn: 'root',
})
export class AnalyticsService {
  private lastViewedKey: string | null = null;

  constructor(private readonly dataLayerAdapter: DataLayerAdapter) {}

  trackViewItem(product: Product): void {
    const viewKey = `${product.id}:${product.slug}`;

    if (this.lastViewedKey === viewKey) {
      return;
    }

    this.lastViewedKey = viewKey;

    this.dataLayerAdapter.push({
      event: 'view_item',
      ecommerce: {
        currency: product.price.currency,
        value: getPrimaryPriceValue(product.price),
        items: [
          {
            item_id: product.sku,
            item_name: product.name,
            item_brand: product.brand,
            item_category: product.category,
            item_variant: product.variantLabel,
            price: getPrimaryPriceValue(product.price),
            quantity: 1,
          },
        ],
      },
    });
  }

  trackAddToCart(product: Product, variant: ProductVariant): void {
    this.dataLayerAdapter.push({
      event: 'add_to_cart',
      ecommerce: {
        currency: product.price.currency,
        value: getPrimaryPriceValue(product.price),
        items: [
          {
            item_id: product.sku,
            item_name: product.name,
            item_brand: product.brand,
            item_category: product.category,
            item_variant: variant.label,
            price: getPrimaryPriceValue(product.price),
            quantity: 1,
          },
        ],
      },
    });
  }
}
