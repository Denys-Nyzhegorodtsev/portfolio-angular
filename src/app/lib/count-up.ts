// Libraries
import { computed, signal } from '@angular/core';
import { inBrowser } from './in-browser';
import { prefersReducedMotion } from './motion';

// Types
import type { Signal } from '@angular/core';

/** Counts from 0 to `to` with an ease-out curve. SSR renders the final value. */
export function countUp(to: Signal<number>, { duration = 1400, delay = 400 } = {}) {
  const progress = signal(1);

  inBrowser(() => {
    if (prefersReducedMotion()) return;
    const t0 = performance.now() + delay;
    let raf = 0;
    const frame = (t: number) => {
      const p = Math.min(1, Math.max(0, (t - t0) / duration));
      progress.set(1 - Math.pow(1 - p, 4));
      if (p < 1) raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
  });

  return computed(() => Math.round(to() * progress()));
}
