import { Injectable, computed, inject, signal } from '@angular/core';
import { rxResource } from '@angular/core/rxjs-interop';
import { catchError, of } from 'rxjs';

import { ProductRepository } from '../../data-access/products/product.repository';
import { Product } from '../../shared/models/product.model';

@Injectable()
export class ProductDetailFacade {
  private readonly repository = inject(ProductRepository);
  private readonly slug = signal<string | undefined>(undefined);

  private readonly productResource = rxResource<Product | null, string | undefined>({
    defaultValue: null,
    params: () => this.slug(),
    stream: ({ params }) => (params ? this.repository.getBySlug(params) : of(null)),
  });

  private readonly relatedResource = rxResource<Product[], string | undefined>({
    defaultValue: [],
    params: () => this.product()?.id,
    stream: ({ params }) =>
      params ? this.repository.getRelatedProducts(params).pipe(catchError(() => of([]))) : of([]),
  });

  readonly product = computed(() => {
    const status = this.productResource.status();

    if (status === 'resolved' || status === 'reloading' || status === 'local') {
      return this.productResource.value();
    }

    return null;
  });
  readonly loading = computed(() => {
    const status = this.productResource.status();
    return status === 'loading' || status === 'reloading';
  });
  readonly error = computed(() => {
    if (this.productResource.status() !== 'error') {
      return null;
    }

    return 'No pudimos cargar el producto.';
  });
  readonly relatedProducts = computed(() => this.relatedResource.value());
  readonly relatedLoading = computed(() => {
    const status = this.relatedResource.status();
    return status === 'loading' || status === 'reloading';
  });

  setSlug(slug: string): void {
    this.slug.set(slug || undefined);
  }
}
