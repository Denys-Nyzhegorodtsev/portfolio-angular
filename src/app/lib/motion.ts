const matches = (query: string) => typeof window !== 'undefined' && matchMedia(query).matches;

export const prefersReducedMotion = () => matches('(prefers-reduced-motion: reduce)');

/**
 * True when the visitor allows motion and uses a precise pointer. Effects like
 * tilt and the cursor glow only run when this is true.
 */
export const motionOk = () => !prefersReducedMotion() && matches('(pointer: fine)');
