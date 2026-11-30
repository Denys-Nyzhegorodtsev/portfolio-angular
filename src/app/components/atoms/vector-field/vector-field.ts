// Libraries
import { Component, ElementRef, inject, input } from '@angular/core';
import { inBrowser } from '@/lib/in-browser';
import { prefersReducedMotion } from '@/lib/motion';

// Types
import type { FieldPoint } from './vector-field.types';

/**
 * A grid of short ticks that sway slowly and turn away from the cursor.
 * Colours are read from CSS variables, so the field follows the theme.
 */
@Component({
  selector: 'canvas[appVectorField]',
  host: { 'aria-hidden': 'true' },
  template: '',
  styleUrl: './vector-field.scss',
})
export class VectorField {
  readonly radius = input(160);

  constructor() {
    const cv = inject<ElementRef<HTMLCanvasElement>>(ElementRef).nativeElement;

    inBrowser(() => {
      const ctx = cv.getContext('2d')!;
      const host = cv.parentElement!;
      const reduce = prefersReducedMotion();
      const root = document.documentElement;

      let w = 0;
      let h = 0;
      let pts: FieldPoint[] = [];
      let mx = -999;
      let my = -999;
      let visible = true;
      let frame = 0;

      const size = () => {
        const dpr = Math.min(2, devicePixelRatio || 1);
        const r = cv.getBoundingClientRect();
        w = r.width;
        h = r.height;
        cv.width = w * dpr;
        cv.height = h * dpr;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        const gap = w < 600 ? 26 : 32;
        pts = [];
        for (let y = gap / 2; y < h; y += gap)
          for (let x = gap / 2; x < w; x += gap) pts.push({ x, y });
      };

      const css = (name: string) => getComputedStyle(root).getPropertyValue(name).trim();

      const draw = (t: number) => {
        if (visible) {
          ctx.clearRect(0, 0, w, h);
          const [a1, a2, faint] = [css('--accent'), css('--accent-2'), css('--faint')];
          ctx.lineCap = 'round';
          for (const p of pts) {
            const dx = p.x - mx;
            const dy = p.y - my;
            const push = Math.max(0, 1 - Math.hypot(dx, dy) / this.radius());
            const wave = Math.sin(t / 1600 + p.x / 110 + p.y / 170) * 1.2;
            const angle = (push > 0 ? Math.atan2(dy, dx) : 0) * push + wave * (1 - push);
            const len = 3 + push * 12;
            ctx.strokeStyle = push > 0.02 ? (push > 0.5 ? a1 : a2) : faint;
            ctx.globalAlpha = 0.35 + push * 0.65;
            ctx.lineWidth = 1.2 + push * 1.3;
            const cx = (Math.cos(angle) * len) / 2;
            const cy = (Math.sin(angle) * len) / 2;
            ctx.beginPath();
            ctx.moveTo(p.x - cx, p.y - cy);
            ctx.lineTo(p.x + cx, p.y + cy);
            ctx.stroke();
          }
          ctx.globalAlpha = 1;
        }
        if (!reduce) frame = requestAnimationFrame(draw);
      };

      const onMove = (e: PointerEvent) => {
        const r = cv.getBoundingClientRect();
        mx = e.clientX - r.left;
        my = e.clientY - r.top;
      };
      const onLeave = () => {
        mx = my = -999;
      };

      // stop drawing while the hero is off screen
      const io = new IntersectionObserver(([entry]) => {
        visible = entry.isIntersecting;
      });
      const ro = new ResizeObserver(size);

      size();
      io.observe(cv);
      ro.observe(cv);
      host.addEventListener('pointermove', onMove);
      host.addEventListener('pointerleave', onLeave);
      frame = requestAnimationFrame(draw);

      return () => {
        cancelAnimationFrame(frame);
        io.disconnect();
        ro.disconnect();
        host.removeEventListener('pointermove', onMove);
        host.removeEventListener('pointerleave', onLeave);
      };
    });
  }
}
