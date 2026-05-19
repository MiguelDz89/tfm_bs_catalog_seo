import { CurrencyPipe, NgOptimizedImage } from '@angular/common';
import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { JsonLdService } from '../../core/services/json-ld.service';
import { ProductCatalogService } from '../../core/services/product-catalog.service';
import { SeoService } from '../../core/services/seo.service';

@Component({
  selector: 'app-home-page',
  imports: [CurrencyPipe, NgOptimizedImage, RouterLink],
  templateUrl: './home.page.html',
  styleUrl: './home.page.scss',
})
export class HomePage {
  private readonly catalog = inject(ProductCatalogService);
  private readonly seo = inject(SeoService);
  private readonly jsonLd = inject(JsonLdService);

  protected readonly products = this.catalog.getFeaturedProducts();
  protected readonly categories = this.catalog.getCategories();

  constructor() {
    const canonicalUrl = this.catalog.absoluteUrl('/');

    this.seo.update({
      title: 'Catálogo público | Productos destacados',
      description: 'Explora productos destacados, categorías y disponibilidad del catálogo público.',
      canonicalUrl,
      imageUrl: this.catalog.absoluteUrl('/products/audifonos-pro.svg'),
      type: 'website',
    });

    this.jsonLd.clearPageJsonLd();
    this.jsonLd.setOrganization();
    this.jsonLd.setWebSite();
  }
}
