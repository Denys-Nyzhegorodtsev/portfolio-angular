// Libraries
import { Component, input } from '@angular/core';
import { countUp } from '@/lib/count-up';

/** A big number that counts up from 0 when the page opens. */
@Component({
  selector: 'b[appStatValue]',
  // one line: a line break here would become a space on the page
  // prettier-ignore
  template: `{{ count() }}@if (suffix(); as suffix) {<em class="suffix">{{ suffix }}</em>}`,
  styleUrl: './stat-value.scss',
})
export class StatValue {
  readonly value = input.required<number>();
  readonly suffix = input<string>();

  protected readonly count = countUp(this.value);
}
