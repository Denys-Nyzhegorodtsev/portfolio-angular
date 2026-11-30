// Libraries
import { Component, input } from '@angular/core';

// Types
import type { ArrowDirection } from './arrow-button.types';

@Component({
  selector: 'button[appArrowButton]',
  host: { type: 'button', '[attr.aria-label]': 'label()' },
  template: `{{ direction() === 'prev' ? '‹' : '›' }}`,
  styleUrl: './arrow-button.scss',
})
export class ArrowButton {
  readonly direction = input.required<ArrowDirection>();
  readonly label = input.required<string>();
}
