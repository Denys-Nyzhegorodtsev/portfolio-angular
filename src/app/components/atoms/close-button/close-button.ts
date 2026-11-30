// Libraries
import { Component, input } from '@angular/core';

// Components
import { AppIcon } from '@/components/atoms/app-icon/app-icon';

@Component({
  selector: 'button[appCloseButton]',
  imports: [AppIcon],
  host: { type: 'button', '[attr.aria-label]': 'label()' },
  template: `<svg appIcon name="close"></svg>`,
  styleUrl: './close-button.scss',
})
export class CloseButton {
  readonly label = input.required<string>();
}
