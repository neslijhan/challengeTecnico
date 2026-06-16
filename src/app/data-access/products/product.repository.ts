import { Observable } from 'rxjs';

import { Product } from '../../shared/models/product.model';

export abstract class ProductRepository {
  abstract getProducts(): Observable<Product[]>;
  abstract getBySlug(slug: string): Observable<Product>;
  abstract getRelatedProducts(productId: string): Observable<Product[]>;
}
