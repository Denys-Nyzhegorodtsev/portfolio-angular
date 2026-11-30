// Libraries
import { Component, input } from '@angular/core';

// Types
import type { MiniButtonSize } from './mini-button.types';

/** A small bordered button, or a link. */
@Component({
  selector: 'button[appMiniButton], a[appMiniButton]',
  host: { '[class]': 'size()' },
  template: `<ng-content />`,
  styleUrl: './mini-button.scss',
})
export class MiniButton {
  readonly size = input<MiniButtonSize>('sm');
}
