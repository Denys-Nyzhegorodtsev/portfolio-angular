// Libraries
import { DOCUMENT, inject, Service } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';

// Config
import { LOCALES, otherLocale } from '@/config/i18n';
import { CANONICAL_URL, SITE_NAME, SITE_URL } from '@/config/site';

// Content
import { getContent } from '@/content';

// Types
import type { Locale } from '@/config/i18n';

/** Address of a page on the main build: canonical, hreflang and og:url use it. */
const absolute = (path: string) => (path === '/' ? CANONICAL_URL : CANONICAL_URL + path);

/**
 * Title, canonical, hreflang and link previews of one language, and <html lang>.
 * They are part of the prerendered page, so link preview bots see them.
 */
@Service()
export class Seo {
  private readonly title = inject(Title);
  private readonly meta = inject(Meta);
  private readonly document = inject(DOCUMENT);

  apply(locale: Locale) {
    const { title, description, imageAlt } = getContent(locale).seo;
    const { path, og, language } = LOCALES[locale];
    const image = `${SITE_URL}/og/og-${locale}.jpg`;

    this.document.documentElement.lang = language;
    this.title.setTitle(title);

    const named = {
      description,
      'twitter:card': 'summary_large_image',
      'twitter:title': title,
      'twitter:description': description,
      'twitter:image': image,
      'twitter:image:alt': imageAlt,
    };
    const properties = {
      'og:type': 'website',
      'og:site_name': SITE_NAME,
      'og:url': absolute(path),
      'og:title': title,
      'og:description': description,
      'og:locale': og,
      'og:locale:alternate': otherLocale(locale).og,
      'og:image': image,
      'og:image:width': '1200',
      'og:image:height': '630',
      'og:image:type': 'image/jpeg',
      'og:image:alt': imageAlt,
    };
    for (const [name, content] of Object.entries(named)) this.meta.updateTag({ name, content });
    for (const [property, content] of Object.entries(properties))
      this.meta.updateTag({ property, content });

    this.link('canonical', path);
    this.link('alternate', LOCALES.en.path, 'x-default');
    this.link('alternate', LOCALES.en.path, 'en');
    this.link('alternate', LOCALES.en.path, 'en-US');
    this.link('alternate', LOCALES.ua.path, 'uk');
    this.link('alternate', LOCALES.ua.path, 'uk-UA');
  }

  private link(rel: string, path: string, hreflang?: string) {
    const selector = `link[rel="${rel}"]` + (hreflang ? `[hreflang="${hreflang}"]` : '');
    let el = this.document.head.querySelector<HTMLLinkElement>(selector);
    if (!el) {
      el = this.document.createElement('link');
      el.rel = rel;
      if (hreflang) el.setAttribute('hreflang', hreflang);
      this.document.head.appendChild(el);
    }
    el.href = absolute(path);
  }
}
