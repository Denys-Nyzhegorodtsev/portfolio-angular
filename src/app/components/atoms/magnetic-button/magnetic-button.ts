// Libraries
import { Component, input } from '@angular/core';

// Components
import { AppIcon } from '@/components/atoms/app-icon/app-icon';

// Types
import type { ButtonVariant } from './magnetic-button.types';

/** A big button, or a link. */
@Component({
  selector: 'a[appMagneticButton], button[appMagneticButton]',
  imports: [AppIcon],
  host: {
    'data-inspect': 'button',
    '[class.primary]': 'variant() === "primary"',
  },
  template: `
    <ng-content />
    @if (variant() === 'primary') {
      <svg appIcon name="arrowRight"></svg>
    }
  `,
  styleUrl: './magnetic-button.scss',
})
export class MagneticButton {
  readonly variant = input<ButtonVariant>('ghost');
}
