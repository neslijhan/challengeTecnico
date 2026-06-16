import { NgOptimizedImage } from '@angular/common';
import { ChangeDetectionStrategy, Component, computed, input, signal } from '@angular/core';

import { ProductImage } from '../../../../shared/models/product.model';

@Component({
  selector: 'app-product-gallery',
  imports: [NgOptimizedImage],
  templateUrl: './product-gallery.component.html',
  styleUrl: './product-gallery.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProductGalleryComponent {
  readonly images = input.required<ProductImage[]>();
  protected readonly activeIndex = signal(0);
  protected readonly activeImage = computed(() => this.images()[this.activeIndex()] ?? this.images()[0]);
}
