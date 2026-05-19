import { BreadcrumbItem, ProductCatalogOutDto } from './catalog.models';
import { BreadcrumbStructuredData, ProductStructuredData, SeoData } from './seo.models';

export const productCatalogOutDtoExample: ProductCatalogOutDto = {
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
};

export const seoDataExample: SeoData = {
  title: 'Audífonos Pro | Catálogo público',
  description: 'Audífonos inalámbricos con cancelación de ruido y estuche de carga compacto.',
  canonicalUrl: 'https://www.example.com/productos/audifonos-pro',
  imageUrl: 'https://www.example.com/products/audifonos-pro.svg',
  robots: 'index, follow',
  type: 'product',
};

export const productStructuredDataExample: ProductStructuredData = {
  '@context': 'https://schema.org',
  '@type': 'Product',
  name: 'Audífonos Pro',
  description: 'Audífonos inalámbricos con cancelación de ruido y estuche de carga compacto.',
  image: 'https://www.example.com/products/audifonos-pro.svg',
  sku: 'AUD-PRO-001',
  brand: {
    '@type': 'Brand',
    name: 'Catalog',
  },
  offers: {
    '@type': 'Offer',
    price: '129.90',
    priceCurrency: 'USD',
    availability: 'https://schema.org/InStock',
    url: 'https://www.example.com/productos/audifonos-pro',
  },
};

export const breadcrumbItemsExample: BreadcrumbItem[] = [
  { name: 'Inicio', url: 'https://www.example.com/' },
  { name: 'Audio', url: 'https://www.example.com/categoria/audio' },
  { name: 'Audífonos Pro', url: 'https://www.example.com/productos/audifonos-pro' },
];

export const breadcrumbStructuredDataExample: BreadcrumbStructuredData = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: breadcrumbItemsExample.map((item, index) => ({
    '@type': 'ListItem',
    position: index + 1,
    name: item.name,
    item: item.url,
  })),
};
