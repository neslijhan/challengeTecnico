import { NgOptimizedImage } from '@angular/common';
import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';

import { Product } from '../../models/product.model';
import { PriceComponent } from '../price/price.component';

@Component({
  selector: 'app-product-card',
  imports: [RouterLink, NgOptimizedImage, PriceComponent],
  template: `
    <article class="product-card">
      <a [routerLink]="['/producto', product().slug]" class="card-link">
        <div class="image-shell">
          <img
            [ngSrc]="product().images[0].url"
            [alt]="product().images[0].alt"
            width="320"
            height="320"
            loading="lazy"
          />
        </div>

        <p class="variant">{{ product().variantLabel }}</p>
        <h3>{{ product().name }}</h3>
        <app-price [price]="product().price" />
      </a>
    </article>
  `,
  styles: [
    `
      .product-card {
        height: 100%;
        border-radius: 1.6rem;
        background: white;
        border: 1px solid rgba(22, 36, 56, 0.08);
        box-shadow: 0 16px 40px rgba(34, 51, 84, 0.06);
        transition: transform 180ms ease, box-shadow 180ms ease;
      }

      .product-card:hover {
        transform: translateY(-4px);
        box-shadow: 0 22px 44px rgba(34, 51, 84, 0.1);
      }

      .card-link {
        display: grid;
        gap: 1rem;
        height: 100%;
        padding: 1rem;
        text-decoration: none;
      }

      .image-shell {
        display: grid;
        place-items: center;
        min-height: 220px;
        border-radius: 1.2rem;
        background: linear-gradient(180deg, #f5fbf8 0%, #edf5ff 100%);
      }

      img {
        width: min(100%, 240px);
        height: auto;
      }

      .variant {
        margin: 0;
        color: #7c8a9c;
        font-weight: 700;
        text-transform: uppercase;
        letter-spacing: 0.04em;
        font-size: 0.8rem;
      }

      h3 {
        margin: 0;
        color: #24364d;
        font-size: 1.1rem;
        line-height: 1.35;
      }
    `,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProductCardComponent {
  readonly product = input.required<Product>();
}
