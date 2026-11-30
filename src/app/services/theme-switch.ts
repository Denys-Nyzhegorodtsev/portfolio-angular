// Libraries
import { DOCUMENT, inject, Service } from '@angular/core';
import { inBrowser } from '@/lib/in-browser';

type Theme = 'dark' | 'light';

const KEY = 'theme';
const LIGHT = '(prefers-color-scheme: light)';

/**
 * Dark-first, but follows the system setting until the visitor picks a theme.
 * The script in index.html sets the first theme before the page is painted.
 */
@Service()
export class ThemeSwitch {
  private readonly document = inject(DOCUMENT);

  constructor() {
    inBrowser(() => {
      const media = matchMedia(LIGHT);
      const onChange = () => {
        const choice = this.saved();
        if (choice !== 'dark' && choice !== 'light') this.apply(media.matches ? 'light' : 'dark');
      };
      media.addEventListener('change', onChange);
      return () => media.removeEventListener('change', onChange);
    });
  }

  /** Switches to the other theme and remembers the choice. */
  toggle() {
    const { classList } = this.document.documentElement;
    const next: Theme = classList.contains('light') ? 'dark' : 'light';
    this.apply(next);
    try {
      localStorage.setItem(KEY, next);
    } catch {
      // private mode: the choice lasts until the page is closed
    }
  }

  private apply(theme: Theme) {
    const { classList } = this.document.documentElement;
    classList.toggle('light', theme === 'light');
    classList.toggle('dark', theme === 'dark');
  }

  private saved() {
    try {
      return localStorage.getItem(KEY);
    } catch {
      return null;
    }
  }
}
