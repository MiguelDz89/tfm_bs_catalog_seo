import { DOCUMENT } from '@angular/common';
import { inject, Injectable } from '@angular/core';
import {
  BreadcrumbStructuredData,
  JsonLdValue,
  ProductStructuredData,
} from '../models/seo.models';
import { BreadcrumbItem, ProductCatalogOutDto } from '../models/catalog.models';
import { SITE_CONFIG } from './site-config.service';

@Injectable({
  providedIn: 'root',
})
export class JsonLdService {
  private readonly document = inject(DOCUMENT);
  private readonly siteConfig = inject(SITE_CONFIG);

  setJsonLd(id: string, data: JsonLdValue | ProductStructuredData | BreadcrumbStructuredData): void {
    const scriptId = `json-ld-${id}`;
    let script = this.document.getElementById(scriptId) as HTMLScriptElement | null;

    if (!script) {
      script = this.document.createElement('script');
      script.id = scriptId;
      script.type = 'application/ld+json';
      this.document.head.appendChild(script);
    }

    script.textContent = JSON.stringify(data);
  }

  removeJsonLd(id: string): void {
    this.document.getElementById(`json-ld-${id}`)?.remove();
  }

  clearPageJsonLd(): void {
    this.removeJsonLd('product');
    this.removeJsonLd('breadcrumb');
  }

  setOrganization(): void {
    this.setJsonLd('organization', {
      '@context': 'https://schema.org',
      '@type': 'Organization',
      name: this.siteConfig.organizationName,
      url: this.siteConfig.siteUrl,
      logo: this.siteConfig.defaultImageUrl,
    });
  }

  setWebSite(): void {
    this.setJsonLd('website', {
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      name: this.siteConfig.siteName,
      url: this.siteConfig.siteUrl,
    });
  }

  buildProduct(product: ProductCatalogOutDto, url: string): ProductStructuredData {
    return {
      '@context': 'https://schema.org',
      '@type': 'Product',
      name: product.name,
      description: product.description,
      image: new URL(product.imageUrl, this.siteConfig.siteUrl).toString(),
      sku: product.sku,
      brand: product.brand ? { '@type': 'Brand', name: product.brand } : undefined,
      offers: {
        '@type': 'Offer',
        price: product.price.toFixed(2),
        priceCurrency: product.currency,
        availability:
          product.stock > 0 ? 'https://schema.org/InStock' : 'https://schema.org/OutOfStock',
        url,
      },
    };
  }

  buildBreadcrumb(items: BreadcrumbItem[]): BreadcrumbStructuredData {
    return {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: items.map((item, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: item.name,
        item: item.url,
      })),
    };
  }
}
