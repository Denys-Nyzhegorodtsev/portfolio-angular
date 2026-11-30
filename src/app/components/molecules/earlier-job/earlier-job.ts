// Libraries
import { Component, input } from '@angular/core';

// Components
import { PeriodLabel } from '@/components/atoms/period-label/period-label';

@Component({
  selector: 'app-earlier-job',
  imports: [PeriodLabel],
  template: `
    <app-period-label [text]="when()" [faint]="true" />
    <b class="name">{{ name() }}</b>
    <span class="text">{{ text() }}</span>
  `,
  styleUrl: './earlier-job.scss',
})
export class EarlierJob {
  readonly when = input.required<string>();
  readonly name = input.required<string>();
  readonly text = input.required<string>();
}
