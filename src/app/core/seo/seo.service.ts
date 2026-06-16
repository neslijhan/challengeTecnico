import { DOCUMENT } from '@angular/common';
import { Inject, Injectable } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';

import { APP_BASE_URL } from '../config/app-base-url.token';
import { Product, getPrimaryPriceValue } from '../../shared/models/product.model';

@Injectable({
  providedIn: 'root',
})
export class SeoService {
  constructor(
    private readonly title: Title,
    private readonly meta: Meta,
    @Inject(DOCUMENT) private readonly document: Document,
    @Inject(APP_BASE_URL) private readonly appBaseUrl: string,
  ) {}

  updateProductSeo(product: Product): void {
    this.title.setTitle(`${product.name} | Pharma Challenge`);
    this.meta.updateTag({
      name: 'description',
      content: product.shortDescription,
    });
    this.meta.updateTag({
      property: 'og:title',
      content: product.name,
    });
    this.meta.updateTag({
      property: 'og:description',
      content: product.shortDescription,
    });
    this.meta.updateTag({
      property: 'og:type',
      content: 'product',
    });
    this.meta.updateTag({
      property: 'og:image',
      content: `${this.appBaseUrl}${product.images[0]?.url ?? ''}`,
    });
    this.meta.updateTag({
      name: 'twitter:card',
      content: 'summary_large_image',
    });
    this.meta.updateTag({
      name: 'twitter:title',
      content: product.name,
    });
    this.meta.updateTag({
      name: 'twitter:description',
      content: product.shortDescription,
    });

    this.updateCanonical(`${this.appBaseUrl}/producto/${product.slug}`);
    this.setJsonLd(product, this.appBaseUrl);
  }

  private updateCanonical(url: string): void {
    let link = this.document.querySelector('link[rel="canonical"]');

    if (!link) {
      link = this.document.createElement('link');
      link.setAttribute('rel', 'canonical');
      this.document.head.appendChild(link);
    }

    link.setAttribute('href', url);
  }

  private setJsonLd(product: Product, canonicalBase: string): void {
    const scriptId = 'product-json-ld';
    this.document.getElementById(scriptId)?.remove();

    const script = this.document.createElement('script');
    script.id = scriptId;
    script.type = 'application/ld+json';
    script.text = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'Product',
      name: product.name,
      sku: product.sku,
      image: product.images.map(image => `${canonicalBase}${image.url}`),
      description: product.shortDescription,
      brand: {
        '@type': 'Brand',
        name: product.brand,
      },
      offers: {
        '@type': 'Offer',
        priceCurrency: product.price.currency,
        price: getPrimaryPriceValue(product.price),
        availability: 'https://schema.org/InStock',
      },
    });

    this.document.head.appendChild(script);
  }
}
