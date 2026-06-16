import { Injectable } from '@angular/core';
import { delay, Observable, of, throwError } from 'rxjs';

import { Product } from '../../shared/models/product.model';
import { PRODUCTS_MOCK } from '../mocks/products.mock';

@Injectable({
  providedIn: 'root',
})
export class ProductMockService {
  getProducts(): Observable<Product[]> {
    return of(PRODUCTS_MOCK).pipe(delay(500));
  }

  getProductBySlug(slug: string): Observable<Product> {
    const product = PRODUCTS_MOCK.find(item => item.slug === slug);

    if (!product) {
      return throwError(() => new Error('Product not found')).pipe(delay(500));
    }

    return of(product).pipe(delay(650));
  }

  getRelatedProducts(productId: string): Observable<Product[]> {
    const product = PRODUCTS_MOCK.find(item => item.id === productId);

    if (!product) {
      return throwError(() => new Error('Related products not found')).pipe(delay(300));
    }

    const related = PRODUCTS_MOCK.filter(item => product.relatedProductIds.includes(item.id));
    return of(related).pipe(delay(400));
  }
}
