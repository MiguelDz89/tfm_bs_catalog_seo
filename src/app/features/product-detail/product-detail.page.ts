import { CurrencyPipe, NgOptimizedImage } from '@angular/common';
import { Component, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { JsonLdService } from '../../core/services/json-ld.service';
import { ProductCatalogService } from '../../core/services/product-catalog.service';
import { SeoService } from '../../core/services/seo.service';

@Component({
  selector: 'app-product-detail-page',
  imports: [CurrencyPipe, NgOptimizedImage],
  templateUrl: './product-detail.page.html',
  styleUrl: './product-detail.page.scss',
})
export class ProductDetailPage {
  private readonly route = inject(ActivatedRoute);
  private readonly catalog = inject(ProductCatalogService);
  private readonly seo = inject(SeoService);
  private readonly jsonLd = inject(JsonLdService);

  protected readonly product = this.catalog.getProductBySlug(
    this.route.snapshot.paramMap.get('slug') ?? '',
  );
  protected readonly breadcrumbs = this.product
    ? this.catalog.buildProductBreadcrumbs(this.product)
    : [];

  constructor() {
    this.jsonLd.clearPageJsonLd();

    if (!this.product) {
      this.seo.update({
        title: 'Producto no encontrado | Catálogo público',
        description: 'El producto solicitado no existe en el catálogo público.',
        canonicalUrl: this.catalog.absoluteUrl(this.route.snapshot.url.join('/')),
        robots: 'noindex, nofollow',
      });
      return;
    }

    const canonicalUrl = this.catalog.absoluteUrl(`/productos/${this.product.slug}`);
    const imageUrl = this.catalog.absoluteUrl(this.product.imageUrl);

    this.seo.update({
      title: `${this.product.name} | Catálogo público`,
      description: this.product.description,
      canonicalUrl,
      imageUrl,
      type: 'product',
    });

    this.jsonLd.setJsonLd('product', this.jsonLd.buildProduct(this.product, canonicalUrl));
    this.jsonLd.setJsonLd('breadcrumb', this.jsonLd.buildBreadcrumb(this.breadcrumbs));
    this.jsonLd.setOrganization();
    this.jsonLd.setWebSite();
  }
}
