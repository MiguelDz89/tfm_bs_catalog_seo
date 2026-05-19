import { CurrencyPipe, NgOptimizedImage } from '@angular/common';
import { Component, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { JsonLdService } from '../../core/services/json-ld.service';
import { ProductCatalogService } from '../../core/services/product-catalog.service';
import { SeoService } from '../../core/services/seo.service';

@Component({
  selector: 'app-category-page',
  imports: [CurrencyPipe, NgOptimizedImage, RouterLink],
  templateUrl: './category.page.html',
  styleUrl: './category.page.scss',
})
export class CategoryPage {
  private readonly route = inject(ActivatedRoute);
  private readonly catalog = inject(ProductCatalogService);
  private readonly seo = inject(SeoService);
  private readonly jsonLd = inject(JsonLdService);

  protected readonly category = this.catalog.getCategoryBySlug(
    this.route.snapshot.paramMap.get('slug') ?? '',
  );
  protected readonly products = this.category
    ? this.catalog.getProductsByCategorySlug(this.category.slug)
    : [];
  protected readonly breadcrumbs = this.category
    ? this.catalog.buildCategoryBreadcrumbs(this.category)
    : [];

  constructor() {
    this.jsonLd.clearPageJsonLd();

    if (!this.category) {
      this.seo.update({
        title: 'Categoría no encontrada | Catálogo público',
        description: 'La categoría solicitada no existe en el catálogo público.',
        canonicalUrl: this.catalog.absoluteUrl(this.route.snapshot.url.join('/')),
        robots: 'noindex, nofollow',
      });
      return;
    }

    const canonicalUrl = this.catalog.absoluteUrl(`/categoria/${this.category.slug}`);

    this.seo.update({
      title: `${this.category.name} | Catálogo público`,
      description: this.category.description,
      canonicalUrl,
      imageUrl: this.catalog.absoluteUrl(this.products[0]?.imageUrl ?? '/products/audifonos-pro.svg'),
      type: 'website',
    });

    this.jsonLd.setJsonLd('breadcrumb', this.jsonLd.buildBreadcrumb(this.breadcrumbs));
    this.jsonLd.setOrganization();
    this.jsonLd.setWebSite();
  }
}
