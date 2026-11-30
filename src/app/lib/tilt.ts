// Libraries
import { Directive, input } from '@angular/core';
import { motionOk } from './motion';

/**
 * 3D tilt toward the pointer, plus --mx / --my CSS variables so the card can
 * draw a spotlight where the pointer is.
 */
@Directive({
  selector: '[appTilt]',
  host: {
    '(pointermove)': 'onMove($event)',
    '(pointerleave)': 'onLeave($event)',
  },
})
export class Tilt {
  /** Largest angle, in degrees */
  readonly tiltMax = input(6);
  readonly tiltPerspective = input(900);

  protected onMove(e: PointerEvent) {
    if (!motionOk()) return;
    const el = e.currentTarget as HTMLElement;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    const max = this.tiltMax();
    el.style.transform = `perspective(${this.tiltPerspective()}px) rotateX(${(0.5 - py) * max}deg) rotateY(${(px - 0.5) * max}deg)`;
    el.style.setProperty('--mx', `${px * 100}%`);
    el.style.setProperty('--my', `${py * 100}%`);
  }

  protected onLeave(e: PointerEvent) {
    (e.currentTarget as HTMLElement).style.transform = '';
  }
}
