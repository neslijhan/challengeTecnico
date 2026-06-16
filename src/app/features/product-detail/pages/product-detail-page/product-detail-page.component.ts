import { ChangeDetectionStrategy, Component, computed, effect, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute } from '@angular/router';
import { map } from 'rxjs';

import { AnalyticsService } from '../../../../core/analytics/analytics.service';
import { BreadcrumbComponent } from '../../../../core/layout/breadcrumb/breadcrumb.component';
import { SeoService } from '../../../../core/seo/seo.service';
import { ErrorStateComponent } from '../../../../shared/components/error-state/error-state.component';
import { SkeletonComponent } from '../../../../shared/components/skeleton/skeleton.component';
import { CartStore } from '../../../cart/cart.store';
import { ProductDetailFacade } from '../../product-detail.facade';
import { ProductDescriptionComponent } from '../../components/product-description/product-description.component';
import { ProductGalleryComponent } from '../../components/product-gallery/product-gallery.component';
import { RelatedProductsComponent } from '../../components/related-products/related-products.component';
import { ProductSummaryComponent } from '../../components/product-summary/product-summary.component';
import { Product, ProductVariant, getPrimaryPriceValue, getPrimaryPriceEntry } from '../../../../shared/models/product.model';

@Component({
  selector: 'app-product-detail-page',
  imports: [
    BreadcrumbComponent,
    ProductGalleryComponent,
    ProductSummaryComponent,
    ProductDescriptionComponent,
    RelatedProductsComponent,
    ErrorStateComponent,
    SkeletonComponent,
  ],
  providers: [ProductDetailFacade],
  templateUrl: './product-detail-page.component.html',
  styleUrl: './product-detail-page.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProductDetailPageComponent {
  private readonly route = inject(ActivatedRoute);
  private readonly seoService = inject(SeoService);
  private readonly analyticsService = inject(AnalyticsService);
  private readonly cartStore = inject(CartStore);

  protected readonly facade = inject(ProductDetailFacade);
  protected readonly slug = toSignal(this.route.paramMap.pipe(map(params => params.get('slug') ?? '')), {
    initialValue: '',
  });
  protected readonly openDescriptionSections = signal<string[]>(['long-description']);

  protected readonly breadcrumbs = computed(() => {
    const product = this.facade.product();

    return [
      { label: 'Farmacia', url: '/productos' },
      { label: product?.name ?? 'Detalle de producto' },
    ];
  });

  constructor() {
    effect(() => {
      const slug = this.slug();

      if (slug) {
        this.facade.setSlug(slug);
      }
    });

    effect(() => {
      const product = this.facade.product();

      if (product) {
        this.seoService.updateProductSeo(product);
        this.analyticsService.trackViewItem(product);
      }
    });
  }

  protected handleAddToCart(product: Product, variant: ProductVariant): void {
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

  protected openLongDescription(anchorId: string): void {
    this.openDescriptionSections.set(
      Array.from(new Set([...this.openDescriptionSections(), 'long-description'])),
    );

    requestAnimationFrame(() => {
      document.getElementById(anchorId)?.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });
    });
  }
}
