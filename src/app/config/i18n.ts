export type Locale = 'en' | 'ua';

interface LocaleInfo {
  code: Locale;
  /** Where the language lives on the site */
  path: string;
  /** BCP 47 tag for <html lang> and hreflang */
  language: string;
  /** Open Graph tag */
  og: string;
  name: string;
}

export const LOCALES: Record<Locale, LocaleInfo> = {
  en: { code: 'en', path: '/', language: 'en-US', og: 'en_US', name: 'English' },
  ua: { code: 'ua', path: '/ua', language: 'uk-UA', og: 'uk_UA', name: 'Українська' },
};

/** Two languages, so the other one is all the language button needs. */
export const otherLocale = (locale: Locale) => LOCALES[locale === 'en' ? 'ua' : 'en'];
