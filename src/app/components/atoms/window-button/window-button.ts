// Libraries
import { Component, computed, input } from '@angular/core';
import { WINDOW_COLORS } from '@/lib/window-colors';

// Types
import type { WindowAction } from '@/lib/window-colors';

const GLYPHS: Record<WindowAction, string> = {
  close: 'M3 3l4 4M7 3 3 7',
  min: 'M2.5 5h5',
  max: 'M5 2.5v5M2.5 5h5',
};

@Component({
  selector: 'button[appWindowButton]',
  host: {
    type: 'button',
    '[style.background]': 'color()',
    '[attr.aria-label]': 'label()',
    '[attr.title]': 'label()',
  },
  template: `
    <svg viewBox="0 0 10 10" aria-hidden="true">
      <path [attr.d]="glyph()" />
    </svg>
  `,
  styleUrl: './window-button.scss',
})
export class WindowButton {
  readonly action = input.required<WindowAction>();
  readonly label = input.required<string>();

  protected readonly color = computed(() => WINDOW_COLORS[this.action()]);
  protected readonly glyph = computed(() => GLYPHS[this.action()]);
}
