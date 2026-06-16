import { ChangeDetectionStrategy, Component, computed, effect, input, output, signal } from '@angular/core';

import { Product, ProductVariant } from '../../../../shared/models/product.model';
import { FavoriteButtonComponent } from '../../../../shared/components/favorite-button/favorite-button.component';
import { PriceComponent } from '../../../../shared/components/price/price.component';
import { VariantSelectorComponent } from '../../../../shared/components/variant-selector/variant-selector.component';

@Component({
  selector: 'app-product-summary',
  imports: [PriceComponent, VariantSelectorComponent, FavoriteButtonComponent],
  templateUrl: './product-summary.component.html',
  styleUrl: './product-summary.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProductSummaryComponent {
  readonly product = input.required<Product>();
  readonly descriptionAnchor = input('long-description');
  readonly openDescription = output<string>();
  readonly addToCart = output<ProductVariant>();
  protected readonly selectedVariantId = signal('');
  protected readonly selectedVariant = computed(
    () =>
      this.product().variants.find(variant => variant.id === this.selectedVariantId()) ??
      this.product().variants[0],
  );

  constructor() {
    effect(() => {
      const firstVariant = this.product().variants[0];
      const currentVariantStillExists = this.product().variants.some(
        variant => variant.id === this.selectedVariantId(),
      );

      if (firstVariant && !currentVariantStillExists) {
        this.selectedVariantId.set(firstVariant.id);
      }
    });
  }

  protected handleOpenDescription(event: Event): void {
    event.preventDefault();
    this.openDescription.emit(this.descriptionAnchor());
  }
}
