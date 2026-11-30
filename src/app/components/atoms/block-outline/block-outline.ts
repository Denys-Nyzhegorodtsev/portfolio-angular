// Libraries
import { Component, input } from '@angular/core';

// Types
import type { OutlineBox } from './block-outline.types';

/** Outline around a block on the page, with its name on top. */
@Component({
  selector: 'app-block-outline',
  host: {
    'aria-hidden': 'true',
    '[class.on]': 'visible() && !!box()',
    '[style.left.px]': 'box() && box()!.left - 4',
    '[style.top.px]': 'box() && box()!.top - 4',
    '[style.width.px]': 'box() && box()!.width + 8',
    '[style.height.px]': 'box() && box()!.height + 8',
  },
  template: `
    @if (label(); as label) {
      <div class="hl-label">{{ label }}</div>
    }
  `,
  styleUrl: './block-outline.scss',
})
export class BlockOutline {
  readonly box = input.required<OutlineBox>();
  readonly label = input<string>();
  readonly visible = input(false);
}
