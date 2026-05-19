import { inject, Injectable } from '@angular/core';
import {
  BreadcrumbItem,
  CategoryCatalogOutDto,
  ProductCatalogOutDto,
} from '../models/catalog.models';
import { SITE_CONFIG } from './site-config.service';

const categories: CategoryCatalogOutDto[] = [
  {
    slug: 'audio',
    name: 'Audio',
    description: 'Audífonos, parlantes y equipos de sonido para uso diario.',
  },
  {
    slug: 'accesorios',
    name: 'Accesorios',
    description: 'Complementos prácticos para mejorar tu espacio de trabajo.',
  },
];

const products: ProductCatalogOutDto[] = [
  {
    id: 'prod-001',
    slug: 'audifonos-pro',
    name: 'Audífonos Pro',
    description: 'Audífonos inalámbricos con cancelación de ruido y estuche de carga compacto.',
    price: 129.9,
    currency: 'USD',
    imageUrl: '/products/audifonos-pro.svg',
    imageAlt: 'Audífonos inalámbricos Pro con estuche de carga',
    imageWidth: 900,
    imageHeight: 700,
    stock: 18,
    categorySlug: 'audio',
    categoryName: 'Audio',
    brand: 'Catalog',
    sku: 'AUD-PRO-001',
  },
  {
    id: 'prod-002',
    slug: 'parlante-studio',
    name: 'Parlante Studio',
    description: 'Parlante portátil con sonido estéreo, batería de larga duración y conexión Bluetooth.',
    price: 89.5,
    currency: 'USD',
    imageUrl: '/products/parlante-studio.svg',
    imageAlt: 'Parlante portátil Studio color verde',
    imageWidth: 900,
    imageHeight: 700,
    stock: 7,
    categorySlug: 'audio',
    categoryName: 'Audio',
    brand: 'Catalog',
    sku: 'SPK-STU-002',
  },
  {
    id: 'prod-003',
    slug: 'soporte-laptop',
    name: 'Soporte para laptop',
    description: 'Soporte ergonómico de aluminio para laptop con altura estable y ventilación.',
    price: 42,
    currency: 'USD',
    imageUrl: '/products/soporte-laptop.svg',
    imageAlt: 'Soporte ergonómico de aluminio para laptop',
    imageWidth: 900,
    imageHeight: 700,
    stock: 0,
    categorySlug: 'accesorios',
    categoryName: 'Accesorios',
    brand: 'Catalog',
    sku: 'ACC-LAP-003',
  },
];

@Injectable({
  providedIn: 'root',
})
export class ProductCatalogService {
  private readonly siteConfig = inject(SITE_CONFIG);

  getFeaturedProducts(): ProductCatalogOutDto[] {
    return products;
  }

  getProductBySlug(slug: string): ProductCatalogOutDto | undefined {
    return products.find((product) => product.slug === slug);
  }

  getCategoryBySlug(slug: string): CategoryCatalogOutDto | undefined {
    return categories.find((category) => category.slug === slug);
  }

  getProductsByCategorySlug(slug: string): ProductCatalogOutDto[] {
    return products.filter((product) => product.categorySlug === slug);
  }

  getCategories(): CategoryCatalogOutDto[] {
    return categories;
  }

  buildProductBreadcrumbs(product: ProductCatalogOutDto): BreadcrumbItem[] {
    return [
      { name: 'Inicio', url: this.absoluteUrl('/') },
      { name: product.categoryName, url: this.absoluteUrl(`/categoria/${product.categorySlug}`) },
      { name: product.name, url: this.absoluteUrl(`/productos/${product.slug}`) },
    ];
  }

  buildCategoryBreadcrumbs(category: CategoryCatalogOutDto): BreadcrumbItem[] {
    return [
      { name: 'Inicio', url: this.absoluteUrl('/') },
      { name: category.name, url: this.absoluteUrl(`/categoria/${category.slug}`) },
    ];
  }

  absoluteUrl(path: string): string {
    return new URL(path, this.siteConfig.siteUrl).toString();
  }
}
