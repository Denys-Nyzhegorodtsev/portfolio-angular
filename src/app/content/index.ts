// Content
import en from './en';
import ua from './ua';

// Types
import type { Locale } from '@/config/i18n';
import type { Content } from './types';

const dictionaries: Record<Locale, Content> = { en, ua };

/** All page copy for a locale. Structure lives in content/types.ts. */
export const getContent = (locale: Locale) => dictionaries[locale];
