// Libraries
import { Component, input } from '@angular/core';

// Components
import { FrameworkLogo } from '@/components/atoms/framework-logo/framework-logo';
import { SoonBadge } from '@/components/atoms/soon-badge/soon-badge';

// Types
import type { OptionFramework } from './framework-option.types';

/** One button of the framework switcher: this build, a link, or "soon". */
@Component({
  selector: 'a[appFrameworkOption], span[appFrameworkOption]',
  imports: [FrameworkLogo, SoonBadge],
  host: {
    '[class.active]': 'active()',
    '[class.soon]': 'soon()',
    '[attr.aria-current]': 'active() ? "page" : null',
    '[attr.aria-disabled]': 'soon() || null',
  },
  template: `
    <svg appFrameworkLogo [framework]="framework()"></svg>
    {{ label() }}
    @if (soon()) {
      <sup appSoonBadge [label]="soonLabel()"></sup>
    }
  `,
  styleUrl: './framework-option.scss',
})
export class FrameworkOption {
  readonly framework = input.required<OptionFramework>();
  readonly label = input.required<string>();
  /** This build */
  readonly active = input(false);
  /** Not built yet */
  readonly soon = input(false);
  readonly soonLabel = input.required<string>();
}
