// Libraries
import { Component, input } from '@angular/core';

// Components
import { ColorDot } from '@/components/atoms/color-dot/color-dot';
import { SoonBadge } from '@/components/atoms/soon-badge/soon-badge';

/** One button of the framework switcher: this build, a link, or "soon". */
@Component({
  selector: 'a[appFrameworkOption], span[appFrameworkOption]',
  imports: [ColorDot, SoonBadge],
  host: {
    '[class.active]': 'active()',
    '[class.soon]': 'soon()',
    '[attr.aria-current]': 'active() ? "page" : null',
    '[attr.aria-disabled]': 'soon() || null',
  },
  template: `
    <app-color-dot [color]="color()" [size]="7" />
    {{ label() }}
    @if (soon()) {
      <sup appSoonBadge [label]="soonLabel()"></sup>
    }
  `,
  styleUrl: './framework-option.scss',
})
export class FrameworkOption {
  readonly label = input.required<string>();
  /** Brand colour of the dot */
  readonly color = input.required<string>();
  /** This build */
  readonly active = input(false);
  /** Not built yet */
  readonly soon = input(false);
  readonly soonLabel = input.required<string>();
}
