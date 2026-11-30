// Libraries
import { Component, input } from '@angular/core';

@Component({
  selector: 'app-color-dot',
  host: {
    'aria-hidden': 'true',
    '[class.pulse]': '!!pulse()',
    '[style.--dot-color]': 'color()',
    '[style.--dot-size]': 'size() + "px"',
    '[style.--dot-pulse]': 'pulse()',
  },
  template: '',
  styleUrl: './color-dot.scss',
})
export class ColorDot {
  /** Any CSS colour: '#00dc82', 'var(--up)' */
  readonly color = input.required<string>();
  /** Diameter in px */
  readonly size = input(8);
  /** Colour of the pulsing ring; no ring without it */
  readonly pulse = input<string>();
}
