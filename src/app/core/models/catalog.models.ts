export interface ProductCatalogOutDto {
  id: string;
  slug: string;
  name: string;
  description: string;
  price: number;
  currency: string;
  imageUrl: string;
  imageAlt: string;
  imageWidth: number;
  imageHeight: number;
  stock: number;
  categorySlug: string;
  categoryName: string;
  brand?: string;
  sku?: string;
}

export interface CategoryCatalogOutDto {
  slug: string;
  name: string;
  description: string;
}

export interface BreadcrumbItem {
  name: string;
  url: string;
}
