import { DOCUMENT, Injectable, inject } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { SITE } from '../data/site-content';
import { buildJsonLd } from './json-ld';

export interface PageSeo {
  title: string;
  description: string;
  /** Caminho a partir da raiz, ex.: '/' ou '/politica-de-privacidade' */
  path: string;
  jsonLd?: boolean;
}

/** Metatags, canonical, robots, Open Graph, Twitter Card e JSON-LD. Roda no SSR/prerender. */
@Injectable({ providedIn: 'root' })
export class SeoService {
  private readonly title = inject(Title);
  private readonly meta = inject(Meta);
  private readonly doc = inject(DOCUMENT);

  apply(page: PageSeo): void {
    const url = SITE.domain ? `${SITE.domain}${page.path}` : '';
    const image = SITE.domain ? `${SITE.domain}${SITE.ogImage}` : SITE.ogImage;

    this.title.setTitle(page.title);
    this.setName('description', page.description);
    // Enquanto o site não for lançado (SITE.launched = false), nada é indexado.
    this.setName('robots', SITE.launched ? 'index, follow, max-image-preview:large' : 'noindex, nofollow');
    this.setName('theme-color', SITE.themeColor);

    this.setProperty('og:type', 'website');
    this.setProperty('og:locale', SITE.locale);
    this.setProperty('og:site_name', SITE.name);
    this.setProperty('og:title', page.title);
    this.setProperty('og:description', page.description);
    this.setProperty('og:image', image);
    this.setProperty('og:image:width', '1200');
    this.setProperty('og:image:height', '630');
    this.setProperty('og:image:alt', 'Laila Thomé Clinic — harmonização facial em Salvador');
    if (url) this.setProperty('og:url', url);

    this.setName('twitter:card', 'summary_large_image');
    this.setName('twitter:title', page.title);
    this.setName('twitter:description', page.description);
    this.setName('twitter:image', image);

    this.setCanonical(url);
    this.setJsonLd(page.jsonLd ? buildJsonLd() : null);
  }

  private setName(name: string, content: string): void {
    this.meta.updateTag({ name, content }, `name="${name}"`);
  }

  private setProperty(property: string, content: string): void {
    this.meta.updateTag({ property, content }, `property="${property}"`);
  }

  private setCanonical(url: string): void {
    let link = this.doc.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!url) {
      link?.remove();
      return;
    }
    if (!link) {
      link = this.doc.createElement('link');
      link.setAttribute('rel', 'canonical');
      this.doc.head.appendChild(link);
    }
    link.setAttribute('href', url);
  }

  private setJsonLd(data: object | null): void {
    const existing = this.doc.head.querySelector('script[data-seo="jsonld"]');
    existing?.remove();
    if (!data) return;
    const script = this.doc.createElement('script');
    script.setAttribute('type', 'application/ld+json');
    script.setAttribute('data-seo', 'jsonld');
    script.textContent = JSON.stringify(data).replace(/</g, '\\u003c');
    this.doc.head.appendChild(script);
  }
}
