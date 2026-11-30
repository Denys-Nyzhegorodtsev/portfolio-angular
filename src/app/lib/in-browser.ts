// Libraries
import { afterNextRender, DestroyRef, inject } from '@angular/core';

/**
 * Runs `setup` in the browser once the component is on the page, never while
 * prerendering. The function it returns cleans up when the component goes away.
 */
export function inBrowser(setup: () => (() => void) | void) {
  const destroyRef = inject(DestroyRef);

  afterNextRender(() => {
    const cleanup = setup();
    if (cleanup) destroyRef.onDestroy(cleanup);
  });
}
