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
  /** Brand colour, shown as a dot in the switcher */
  color: string;
  /** Public address of that build, without a trailing slash */
  url: string | null;
}

export const FRAMEWORKS: Framework[] = [
  {
    id: 'nuxt',
    label: 'Nuxt',
    color: '#00dc82',
    url: 'https://denys-nyzhehorodtsev-nuxt.netlify.app',
  },
  { id: 'next', label: 'Next', color: '#61dafb', url: 'https://denys-nyzhehorodtsev.netlify.app' },
  {
    id: 'angular',
    label: 'Angular',
    color: '#dd0031',
    url: 'https://denys-nyzhehorodtsev-angular.netlify.app',
  },
];

/** The framework of this build. */
export const CURRENT = FRAMEWORKS.find((f) => f.id === 'angular')!;
