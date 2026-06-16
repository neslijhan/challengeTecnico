import { ChangeDetectionStrategy, Component, ElementRef, afterNextRender, effect, inject, input, signal, viewChild } from '@angular/core';
import { RouterLink } from '@angular/router';

import { AnalyticsService } from '../../../../core/analytics/analytics.service';
import { SkeletonComponent } from '../../../../shared/components/skeleton/skeleton.component';
import { Product, ProductVariant, getPrimaryPriceValue, getPrimaryPriceEntry } from '../../../../shared/models/product.model';
import { CartStore } from '../../../cart/cart.store';
import { RelatedProductCardComponent } from '../related-product-card/related-product-card.component';
import { CarouselNavButtonComponent } from '../../../../shared/components/carousel-nav-button/carousel-nav-button.component';

@Component({
  selector: 'app-related-products',
  imports: [
    RouterLink,
    RelatedProductCardComponent,
    SkeletonComponent,
    CarouselNavButtonComponent,
  ],
  templateUrl: './related-products.component.html',
  styleUrl: './related-products.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class RelatedProductsComponent {
  private readonly cartStore = inject(CartStore);
  private readonly analyticsService = inject(AnalyticsService);

  readonly products = input.required<Product[]>();
  readonly loading = input(false);
  readonly title = input('Lo más buscado');
  readonly actionLabel = input('Mostrar más');
  readonly actionUrl = input('/productos');

  protected readonly trackRef = viewChild<ElementRef<HTMLElement>>('track');
  protected readonly canScrollPrev = signal(false);
  protected readonly canScrollNext = signal(true);
  protected readonly placeholders = Array.from({ length: 4 }, (_, index) => index);

  constructor() {
    afterNextRender(() => {
      this.updateNavigation();
    });

    effect(() => {
      this.loading();
      this.products();

      queueMicrotask(() => {
        this.updateNavigation();
      });
    });
  }

  protected scroll(direction: 'previous' | 'next'): void {
    const track = this.trackRef()?.nativeElement;

    if (!track) {
      return;
    }

    const multiplier = direction === 'next' ? 1 : -1;
    track.scrollBy({
      left: track.clientWidth * 0.9 * multiplier,
      behavior: 'smooth',
    });
  }

  protected syncNavigation(): void {
    this.updateNavigation();
  }

  protected addProductToCart(product: Product, variant: ProductVariant): void {
    this.cartStore.addItem({
      productId: product.id,
      slug: product.slug,
      name: product.name,
      sku: product.sku,
      variantId: variant.id,
      variantLabel: variant.label,
      quantity: 1,
      unitPrice: getPrimaryPriceValue(product.price),
      regularUnitPrice: product.price.regular.amount,
      applicableCards: getPrimaryPriceEntry(product.price).applicableCards,
      imageUrl: variant.imageUrl ?? product.images[0].url,
    });
    this.analyticsService.trackAddToCart(product, variant);
  }

  private updateNavigation(): void {
    const track = this.trackRef()?.nativeElement;

    if (!track) {
      return;
    }

    const maxScrollLeft = Math.max(track.scrollWidth - track.clientWidth, 0);
    this.canScrollPrev.set(track.scrollLeft > 8);
    this.canScrollNext.set(track.scrollLeft < maxScrollLeft - 8);
  }
}
