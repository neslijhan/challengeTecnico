import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { catchError, delay, map, of, startWith, switchMap } from 'rxjs';

import { AnalyticsService } from '../../../../core/analytics/analytics.service';
import { ProductRepository } from '../../../../data-access/products/product.repository';
import { ErrorStateComponent } from '../../../../shared/components/error-state/error-state.component';
import { SkeletonComponent } from '../../../../shared/components/skeleton/skeleton.component';
import { Product, ProductVariant, getPrimaryPriceValue, getPrimaryPriceEntry } from '../../../../shared/models/product.model';
import { CartStore } from '../../../cart/cart.store';
import { ProductGridComponent } from '../../components/product-grid/product-grid.component';

@Component({
  selector: 'app-product-list-page',
  imports: [RouterLink, ProductGridComponent, ErrorStateComponent, SkeletonComponent],
  templateUrl: './product-list-page.component.html',
  styleUrl: './product-list-page.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProductListPageComponent {
  private readonly route = inject(ActivatedRoute);
  private readonly repository = inject(ProductRepository);
  private readonly cartStore = inject(CartStore);
  private readonly analyticsService = inject(AnalyticsService);

  protected readonly placeholders = Array.from({ length: 8 }, (_, index) => index);

  private readonly state = toSignal(
    this.route.queryParamMap.pipe(map(params => params.get('state'))),
    { initialValue: null },
  );

  private readonly listState = toSignal(
    this.route.queryParamMap.pipe(
      switchMap(params => {
        if (params.get('state') === 'error') {
          return of({
            products: [],
            loading: false,
            error: 'error',
          }).pipe(delay(450));
        }

        return this.repository.getProducts().pipe(
          map(products => ({ products, loading: false, error: null })),
          startWith({ products: [], loading: true, error: null }),
          catchError(() => of({ products: [], loading: false, error: 'error' })),
        );
      }),
    ),
    {
      initialValue: { products: [], loading: true, error: null as string | null },
    },
  );

  protected readonly vm = computed(() => ({
    products: this.listState().products,
    loading: this.listState().loading,
    error: this.state() === 'error' || this.listState().error,
  }));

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
}
