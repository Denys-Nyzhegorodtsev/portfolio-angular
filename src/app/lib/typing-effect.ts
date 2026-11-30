// Libraries
import { computed, signal } from '@angular/core';
import { inBrowser } from './in-browser';
import { prefersReducedMotion } from './motion';

// Types
import type { Signal } from '@angular/core';

/**
 * Types each word, holds it, erases it, moves to the next one.
 * Starts from the first word already shown, so the SSR HTML is meaningful
 * and nothing jumps on hydration. Does nothing when motion is reduced.
 */
export function typingEffect(
  words: Signal<string[]>,
  { typeMs = 60, eraseMs = 28, holdMs = 1800, startDelay = 2600 } = {},
) {
  const typed = signal<string | null>(null);

  inBrowser(() => {
    const list = words();
    if (prefersReducedMotion() || !list.length) return;
    let shown = list[0];
    let index = 0;
    let erasing = true;
    let timer: ReturnType<typeof setTimeout>;

    const step = () => {
      const word = list[index % list.length];
      if (!erasing && shown === word) {
        erasing = true;
        timer = setTimeout(step, holdMs);
        return;
      }
      if (erasing && shown === '') {
        erasing = false;
        index++;
        timer = setTimeout(step, 250);
        return;
      }
      shown = erasing ? shown.slice(0, -1) : word.slice(0, shown.length + 1);
      typed.set(shown);
      timer = setTimeout(step, erasing ? eraseMs : typeMs);
    };

    timer = setTimeout(step, startDelay);
    return () => clearTimeout(timer);
  });

  return computed(() => typed() ?? words()[0] ?? '');
}
