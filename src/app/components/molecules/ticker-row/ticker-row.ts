// Libraries
import { Component, computed, input } from '@angular/core';

// Components
import { PriceChange } from '@/components/atoms/price-change/price-change';
import { SparkLine } from '@/components/atoms/spark-line/spark-line';

// Types
import type { TickerPrice } from './ticker-row.types';

const format = (price: number) =>
  price >= 1000
    ? price.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
    : price.toFixed(price < 10 ? 4 : 2);

@Component({
  selector: 'tr[appTickerRow]',
  imports: [PriceChange, SparkLine],
  host: {
    '[class.flash-up]': 'row().flash === "up"',
    '[class.flash-down]': 'row().flash === "down"',
  },
  template: `
    <td>{{ row().pair }}</td>
    <td>{{ price() }}</td>
    <td><app-price-change [percent]="change()" /></td>
    <td><svg appSparkLine [values]="row().history"></svg></td>
  `,
  styleUrl: './ticker-row.scss',
})
export class TickerRow {
  readonly row = input.required<TickerPrice>();

  protected readonly price = computed(() => format(this.row().price));
  protected readonly change = computed(() => (this.row().price / this.row().open - 1) * 100);
}
