// Libraries
import { Component, computed, input } from '@angular/core';

/** Signed percentage: green when it grew, red when it fell. */
@Component({
  selector: 'app-price-change',
  host: { '[class]': 'percent() >= 0 ? "up" : "down"' },
  template: `{{ text() }}`,
  styleUrl: './price-change.scss',
})
export class PriceChange {
  readonly percent = input.required<number>();

  protected readonly text = computed(
    () => `${this.percent() >= 0 ? '+' : ''}${this.percent().toFixed(2)}%`,
  );
}
