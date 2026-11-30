// Libraries
import { Component, input } from '@angular/core';

// Components
import { AppIcon } from '@/components/atoms/app-icon/app-icon';

// Types
import type { IconName } from '@/lib/icons';

/**
 * Icon, label and value in a bordered row. The value is the card's content;
 * elements with the `action` attribute go to the right.
 */
@Component({
  selector: 'div[appContactCard], a[appContactCard]',
  imports: [AppIcon],
  host: { '[class.wide]': 'wide()' },
  template: `
    <svg appIcon class="icon" [name]="icon()" [size]="22"></svg>
    <div class="text">
      <small class="label">{{ label() }}</small>
      <span class="value"><ng-content /></span>
    </div>
    <ng-content select="[action]" />
  `,
  styleUrl: './contact-card.scss',
})
export class ContactCard {
  readonly icon = input.required<IconName>();
  readonly label = input.required<string>();
  /** Spans the whole row */
  readonly wide = input(false);
}
