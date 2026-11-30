// Libraries
import { Service, signal } from '@angular/core';

// Types
import type PrismNamespace from 'prismjs';

type PrismInstance = typeof PrismNamespace;
export type Lang = 'typescript' | 'tsx' | 'scss' | 'markup';

const escape = (s: string) =>
  s.replace(/[&<>]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' })[c]!);

/** Syntax highlighting. Prism and its grammars are downloaded on the first load(). */
@Service()
export class Highlighter {
  private readonly prism = signal<PrismInstance | null>(null);
  private loading?: Promise<void>;

  /** Browser only. Everything that called highlight() updates once Prism is ready. */
  load() {
    this.loading ??= this.download().catch(() => {
      this.loading = undefined; // offline: the next call tries again
    });
  }

  /** Returns highlighted HTML. Falls back to escaped text until Prism is loaded. */
  highlight(code: string, lang: Lang) {
    const prism = this.prism();
    const grammar = prism?.languages[lang];
    return prism && grammar ? prism.highlight(code, grammar, lang) : escape(code);
  }

  private async download() {
    const { default: prism } = await import('prismjs');
    // the grammars look for a global Prism
    Object.assign(globalThis, { Prism: prism });
    // one after another: each grammar extends the previous ones
    await import('prismjs/components/prism-typescript');
    await import('prismjs/components/prism-jsx');
    await import('prismjs/components/prism-tsx');
    await import('prismjs/components/prism-scss');
    this.prism.set(prism);
  }
}

export function langOf(file: string): Lang {
  if (file.endsWith('.scss')) return 'scss';
  if (file.endsWith('.html')) return 'markup';
  return 'typescript';
}

export const langLabel: Record<Lang, string> = {
  typescript: 'TypeScript',
  tsx: 'TypeScript React',
  scss: 'SCSS',
  markup: 'Angular template',
};
