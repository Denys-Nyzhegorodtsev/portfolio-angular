// Libraries
import { prefersReducedMotion } from './motion';

/** Marks the caret position inside code before it is highlighted. */
export const CARET = '';

/**
 * Text that "types" itself from one value to the next, like someone editing:
 * it keeps the common start and end, erases the middle that differs, then
 * types the new middle. Every frame goes to `show`, with CARET where the
 * cursor is.
 */
export function createTyper(initial: string, show: (text: string) => void) {
  let value = initial;
  let job = 0;

  /** Resolves true when `next` is fully typed, false if another call took over. */
  return (next: string, { cps = 70, instant = false } = {}) =>
    new Promise<boolean>((done) => {
      const mine = ++job;
      const prev = value;
      value = next;
      if (instant || prefersReducedMotion()) {
        show(next);
        return done(true);
      }

      // longest common prefix and suffix
      let a = 0;
      while (a < prev.length && a < next.length && prev[a] === next[a]) a++;
      let b = 0;
      while (
        b < prev.length - a &&
        b < next.length - a &&
        prev[prev.length - 1 - b] === next[next.length - 1 - b]
      )
        b++;
      const head = next.slice(0, a);
      const tail = next.slice(next.length - b);
      const oldMid = prev.slice(a, prev.length - b);
      const newMid = next.slice(a, next.length - b);

      const step = Math.max(1, Math.round(cps / 60)); // chars per frame
      let erase = oldMid.length;
      let typed = 0;
      const frame = () => {
        if (mine !== job) return done(false);
        if (erase > 0)
          erase = Math.max(0, erase - step * 2); // erasing is faster
        else typed = Math.min(newMid.length, typed + step);
        const mid = erase > 0 ? oldMid.slice(0, erase) : newMid.slice(0, typed);
        const finished = erase === 0 && typed === newMid.length;
        show(finished ? next : head + mid + CARET + tail);
        if (finished) done(true);
        else requestAnimationFrame(frame);
      };
      frame();
    });
}
