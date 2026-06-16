import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

import { Product } from '../../shared/models/product.model';
import { ProductMockService } from './product.mock.service';
import { ProductRepository } from './product.repository';

@Injectable({
  providedIn: 'root',
})
export class ProductMockRepository implements ProductRepository {
  constructor(private readonly mockService: ProductMockService) {}

  getProducts(): Observable<Product[]> {
    return this.mockService.getProducts();
  }

  getBySlug(slug: string): Observable<Product> {
    return this.mockService.getProductBySlug(slug);
  }

  getRelatedProducts(productId: string): Observable<Product[]> {
    return this.mockService.getRelatedProducts(productId);
  }
}
