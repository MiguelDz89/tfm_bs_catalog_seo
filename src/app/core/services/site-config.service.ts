import { InjectionToken } from '@angular/core';

export interface SiteConfig {
  siteName: string;
  siteUrl: string;
  defaultImageUrl: string;
  organizationName: string;
}

export const SITE_CONFIG = new InjectionToken<SiteConfig>('SITE_CONFIG', {
  providedIn: 'root',
  factory: () => ({
    siteName: 'Catálogo público',
    siteUrl: 'https://www.example.com',
    defaultImageUrl: 'https://www.example.com/products/audifonos-pro.svg',
    organizationName: 'Catálogo público',
  }),
});
