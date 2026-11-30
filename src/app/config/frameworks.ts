/**
 * The same portfolio is built three times: in Next.js, Nuxt and Angular. Each
 * build is its own project and deploy. The switcher in the nav links between
 * them, and Inspect mode in each build shows that build's code.
 *
 * When a build moves to another domain, change its `url` here. `url: null`
 * means the build doesn't exist yet; the switcher shows "soon".
 */
export type FrameworkId = 'nuxt' | 'next' | 'angular';

export interface Framework {
  id: FrameworkId;
  label: string;
  /** Public address of that build, without a trailing slash */
  url: string | null;
}

export const FRAMEWORKS: Framework[] = [
  { id: 'nuxt', label: 'Nuxt', url: 'https://denys-nyzhehorodtsev-nuxt.netlify.app' },
  { id: 'next', label: 'Next', url: 'https://denys-nyzhehorodtsev.netlify.app' },
  { id: 'angular', label: 'Angular', url: 'https://denys-nyzhehorodtsev-angular.netlify.app' },
];

/** The framework of this build. */
export const CURRENT = FRAMEWORKS.find((f) => f.id === 'angular')!;
