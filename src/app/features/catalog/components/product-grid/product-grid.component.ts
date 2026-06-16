import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';

import { RelatedProductCardComponent } from '../../../product-detail/components/related-product-card/related-product-card.component';
import { Product, ProductVariant } from '../../../../shared/models/product.model';

@Component({
  selector: 'app-product-grid',
  imports: [RelatedProductCardComponent],
  template: `
    <section class="product-grid" aria-label="Listado de productos">
      @for (product of products(); track product.id) {
        <app-related-product-card
          [product]="product"
          [appearance]="'listing'"
          (addToCart)="addToCart.emit({ product, variant: $event })"
        />
      }
    </section>
  `,
  styles: [
    `
      .product-grid {
        display: grid;
        grid-template-columns: repeat(4, minmax(0, 1fr));
        gap: 1.35rem;
      }

      @media (max-width: 1120px) {
        .product-grid {
          grid-template-columns: repeat(2, minmax(0, 1fr));
        }
      }

      @media (max-width: 768px) {
        .product-grid {
          grid-template-columns: 1fr;
          gap: 1rem;
        }
      }
    `,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProductGridComponent {
  readonly products = input.required<Product[]>();
  readonly addToCart = output<{ product: Product; variant: ProductVariant }>();
}
