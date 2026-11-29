import { DOCUMENT } from '@angular/common';
import { Injectable, inject } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { DEFAULT_OG_IMAGE, SITE_NAME, SITE_URL } from '../config/site';

export interface SeoInput {
  title: string;
  description: string;
  path: string;
  image?: string;
  /** e.g. 'noindex, nofollow' for the 404 page */
  robots?: string;
}

const CANONICAL_ID = 'app-canonical';
const JSON_LD_ID = 'app-jsonld-person';

@Injectable({ providedIn: 'root' })
export class SeoService {
  private readonly title = inject(Title);
  private readonly meta = inject(Meta);
  private readonly document = inject(DOCUMENT);

  set(input: SeoInput): void {
    const path = this.normalizePath(input.path);
    const url = `${SITE_URL}${path === '/' ? '' : path}`;
    const image = this.toAbsoluteUrl(input.image ?? DEFAULT_OG_IMAGE);
    const description = input.description.trim();

    this.title.setTitle(input.title);

    this.updateName('description', description);
    this.updateName('twitter:card', 'summary_large_image');
    this.updateName('twitter:title', input.title);
    this.updateName('twitter:description', description);

    this.updateProperty('og:title', input.title);
    this.updateProperty('og:description', description);
    this.updateProperty('og:url', url);
    this.updateProperty('og:type', 'website');
    this.updateProperty('og:site_name', SITE_NAME);
    this.updateProperty('og:image', image);

    if (input.robots) {
      this.updateName('robots', input.robots);
    } else {
      this.meta.removeTag('name="robots"');
    }

    this.setCanonical(url);
  }

  setPersonJsonLd(data: {
    name: string;
    jobTitle: string;
    url: string;
    sameAs: string[];
  }): void {
    const el = this.ensureElement('script', JSON_LD_ID, this.document.head);
    el.setAttribute('type', 'application/ld+json');
    el.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'Person',
      name: data.name,
      jobTitle: data.jobTitle,
      url: data.url,
      sameAs: data.sameAs,
    });
  }

  clearPersonJsonLd(): void {
    this.document.getElementById(JSON_LD_ID)?.remove();
  }

  /** Trim plain text to maxLen at a word boundary. */
  trimDescription(text: string, maxLen = 155): string {
    const clean = text.replace(/\s+/g, ' ').trim();
    if (clean.length <= maxLen) return clean;

    const slice = clean.slice(0, maxLen + 1);
    const lastSpace = slice.lastIndexOf(' ');
    const cut = lastSpace > 80 ? lastSpace : maxLen;
    return `${clean.slice(0, cut).trimEnd()}…`;
  }

  private normalizePath(path: string): string {
    if (!path || path === '/') return '/';
    const withSlash = path.startsWith('/') ? path : `/${path}`;
    return withSlash.length > 1 ? withSlash.replace(/\/+$/, '') : withSlash;
  }

  private toAbsoluteUrl(pathOrUrl: string): string {
    if (/^https?:\/\//i.test(pathOrUrl)) return pathOrUrl;
    const path = pathOrUrl.startsWith('/') ? pathOrUrl : `/${pathOrUrl}`;
    return `${SITE_URL}${path}`;
  }

  private updateName(name: string, content: string): void {
    if (this.meta.getTag(`name="${name}"`)) {
      this.meta.updateTag({ name, content });
    } else {
      this.meta.addTag({ name, content });
    }
  }

  private updateProperty(property: string, content: string): void {
    if (this.meta.getTag(`property="${property}"`)) {
      this.meta.updateTag({ property, content });
    } else {
      this.meta.addTag({ property, content });
    }
  }

  private setCanonical(href: string): void {
    const link = this.ensureElement('link', CANONICAL_ID, this.document.head) as HTMLLinkElement;
    link.setAttribute('rel', 'canonical');
    link.setAttribute('href', href);
  }

  private ensureElement(tag: string, id: string, parent: ParentNode): HTMLElement {
    let el = this.document.getElementById(id);
    if (!el) {
      el = this.document.createElement(tag);
      el.id = id;
      parent.appendChild(el);
    }
    return el;
  }
}
