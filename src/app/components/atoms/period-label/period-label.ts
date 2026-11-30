// Libraries
import { Component, input } from '@angular/core';

/** Years of a job or a project, e.g. "2016 – 2020". */
@Component({
  selector: 'app-period-label',
  host: { '[class.faint]': 'faint()' },
  template: `{{ text() }}`,
  styleUrl: './period-label.scss',
})
export class PeriodLabel {
  readonly text = input.required<string>();
  readonly faint = input(false);
}
