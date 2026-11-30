// Libraries
import { Component, input } from '@angular/core';

// Components
import { AppIcon } from '@/components/atoms/app-icon/app-icon';

// Types
import type { IconName } from '@/lib/icons';

@Component({
  selector: 'a[appSocialLink]',
  imports: [AppIcon],
  template: `
    <svg appIcon class="icon" [name]="icon()"></svg>
    <span class="text">{{ label() }}</span>
  `,
  styleUrl: './social-link.scss',
})
export class SocialLink {
  readonly icon = input.required<IconName>();
  readonly label = input.required<string>();
}
