// Libraries
import { TestBed } from '@angular/core/testing';
import { provideRouter, withComponentInputBinding } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { routes } from '@/app.routes';

// Config
import { CURRENT, FRAMEWORKS } from '@/config/frameworks';
import { CANONICAL_URL } from '@/config/site';

// Content
import { getContent } from '@/content';

// Types
import type { Locale } from '@/config/i18n';

// what jsdom doesn't have
class ObserverStub {
  observe() {
    return undefined;
  }
  disconnect() {
    return undefined;
  }
}

beforeAll(() => {
  vi.stubGlobal('matchMedia', (query: string) => ({
    matches: query.includes('reduced-motion'),
    addEventListener: () => undefined,
    removeEventListener: () => undefined,
  }));
  vi.stubGlobal('IntersectionObserver', ObserverStub);
  vi.stubGlobal('ResizeObserver', ObserverStub);
  const context = new Proxy({}, { get: () => () => undefined, set: () => true });
  vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue(context as never);
});

async function open(url: string) {
  TestBed.configureTestingModule({
    providers: [provideRouter(routes, withComponentInputBinding())],
  });
  const harness = await RouterTestingHarness.create();
  await harness.navigateByUrl(url);
  return harness.routeNativeElement!;
}

describe.each<[string, Locale, string]>([
  ['/', 'en', 'en-US'],
  ['/ua', 'ua', 'uk-UA'],
])('The page at %s', (url, locale, language) => {
  const content = getContent(locale);

  it('shows every section in its language', async () => {
    const page = await open(url);
    const title = `${content.hero.first} ${content.hero.last}`;
    expect(page.querySelector('h1')?.getAttribute('aria-label')).toBe(title);
    for (const id of ['svgforce', 'work', 'skills', 'contact']) {
      expect(page.querySelector(`section#${id}`), id).not.toBeNull();
    }
    expect(page.textContent).toContain(content.realtime.title);
    expect(page.querySelectorAll('tr[appTickerRow]').length).toBe(5);
  });

  it('sets the language and the link preview', async () => {
    await open(url);
    const meta = (property: string) =>
      document.head.querySelector<HTMLMetaElement>(`meta[property="${property}"]`)?.content;
    const path = url === '/' ? '' : url;
    expect(document.documentElement.lang).toBe(language);
    expect(document.title).toBe(content.seo.title);
    expect(meta('og:image')).toBe(`${CURRENT.url}/og/og-${locale}.jpg`);
    // the canonical link names the main build, the Next one
    expect(document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]')?.href).toBe(
      new URL(CANONICAL_URL + path).href,
    );
  });

  it('links the other builds without the section', async () => {
    const page = await open(`${url}?ref=cv#contact`);
    const links = [...page.querySelectorAll<HTMLAnchorElement>('app-framework-switcher a')];
    expect(links.length).toBe(4);
    for (const { href } of links) expect(new URL(href).href).toBe(new URL(href).origin + url);
  });

  it('marks Angular as this build and links the other two', async () => {
    const page = await open(url);
    const switcher = page.querySelector('header app-framework-switcher')!;
    expect(switcher.querySelector('[aria-current="page"]')?.textContent?.trim()).toBe('Angular');
    const links = [...switcher.querySelectorAll('a')].map((a) => a.href);
    expect(links).toEqual(FRAMEWORKS.filter((f) => f.id !== 'angular').map((f) => f.url + url));
  });
});
