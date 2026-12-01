// Config
import { CURRENT, FRAMEWORKS } from './frameworks';

/**
 * This site's public address, without a trailing slash. Link preview images
 * are built from it.
 */
export const SITE_URL = CURRENT.url!;

/**
 * The same portfolio is also built in Next and Nuxt. Search engines should
 * index one copy only, so canonical, hreflang and og:url of this build point
 * to the Next build. Visitors can still open and switch between all three.
 */
export const CANONICAL_URL = FRAMEWORKS.find((f) => f.id === 'next')!.url!;

export const SITE_NAME = 'Denys Nyzhehorodtsev';
