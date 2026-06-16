import { NgOptimizedImage } from '@angular/common';
import { ChangeDetectionStrategy, Component, computed, input, output } from '@angular/core';
import { RouterLink } from '@angular/router';

import { FavoriteButtonComponent } from '../../../../shared/components/favorite-button/favorite-button.component';
import { MarketingChipComponent } from '../../../../shared/components/marketing-chip/marketing-chip.component';
import { PriceComponent } from '../../../../shared/components/price/price.component';
import { Product, ProductVariant } from '../../../../shared/models/product.model';

@Component({
  selector: 'app-related-product-card',
  imports: [
    RouterLink,
    NgOptimizedImage,
    PriceComponent,
    MarketingChipComponent,
    FavoriteButtonComponent,
  ],
  templateUrl: './related-product-card.component.html',
  styleUrl: './related-product-card.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class RelatedProductCardComponent {
  readonly product = input.required<Product>();
  readonly appearance = input<'rich' | 'listing'>('rich');
  readonly addToCart = output<ProductVariant>();

  protected readonly primaryVariant = computed(() => this.product().variants[0]);
  protected readonly cardImage = computed(() => ({
    url: this.product().relatedCard?.imageUrl ?? this.product().images[0].url,
    alt: this.product().relatedCard?.imageAlt ?? this.product().images[0].alt,
  }));
}
