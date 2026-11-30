// Libraries
import { Component, input } from '@angular/core';

// Components
import { ColorDot } from '@/components/atoms/color-dot/color-dot';

@Component({
  selector: 'app-status-pill',
  imports: [ColorDot],
  template: `
    <app-color-dot [color]="color()" [pulse]="color()" />
    {{ text() }}
  `,
  styleUrl: './status-pill.scss',
})
export class StatusPill {
  readonly text = input.required<string>();
  readonly color = input('var(--up)');
}
