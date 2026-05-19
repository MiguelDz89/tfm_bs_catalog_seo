import { inject, Injectable } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { SeoData } from '../models/seo.models';
import { CanonicalService } from './canonical.service';
import { SITE_CONFIG } from './site-config.service';

@Injectable({
  providedIn: 'root',
})
export class SeoService {
  private readonly title = inject(Title);
  private readonly meta = inject(Meta);
  private readonly canonical = inject(CanonicalService);
  private readonly siteConfig = inject(SITE_CONFIG);

  update(data: SeoData): void {
    const robots = data.robots ?? 'index, follow';
    const type = data.type ?? 'website';
    const imageUrl = data.imageUrl ?? this.siteConfig.defaultImageUrl;

    this.title.setTitle(data.title);
    this.setName('description', data.description);
    this.setName('robots', robots);
    this.canonical.setCanonical(data.canonicalUrl);

    this.setProperty('og:title', data.title);
    this.setProperty('og:description', data.description);
    this.setProperty('og:image', imageUrl);
    this.setProperty('og:url', data.canonicalUrl);
    this.setProperty('og:type', type);
    this.setProperty('og:site_name', this.siteConfig.siteName);

    this.setName('twitter:card', 'summary_large_image');
    this.setName('twitter:title', data.title);
    this.setName('twitter:description', data.description);
    this.setName('twitter:image', imageUrl);
  }

  private setName(name: string, content: string): void {
    this.meta.updateTag({ name, content });
  }

  private setProperty(property: string, content: string): void {
    this.meta.updateTag({ property, content });
  }
}
