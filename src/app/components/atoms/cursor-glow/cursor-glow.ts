// Libraries
import { Component, ElementRef, inject } from '@angular/core';
import { inBrowser } from '@/lib/in-browser';
import { motionOk } from '@/lib/motion';

/** A soft light that follows the pointer. Only on devices with a mouse. */
@Component({
  selector: 'app-cursor-glow',
  host: { 'aria-hidden': 'true' },
  template: '',
  styleUrl: './cursor-glow.scss',
})
export class CursorGlow {
  constructor() {
    const { style } = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;

    inBrowser(() => {
      if (!motionOk()) return;
      const move = (e: PointerEvent) => {
        style.opacity = '1';
        style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
      };
      addEventListener('pointermove', move, { passive: true });
      return () => removeEventListener('pointermove', move);
    });
  }
}
