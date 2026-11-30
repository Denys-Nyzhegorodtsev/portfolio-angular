// Libraries
import { Component, input } from '@angular/core';

// Components
import { StatValue } from '@/components/atoms/stat-value/stat-value';

@Component({
  selector: 'app-stat-card',
  imports: [StatValue],
  template: `
    <b appStatValue [value]="value()" [suffix]="suffix()"></b>
    <span class="lbl">{{ label() }}</span>
  `,
  styleUrl: './stat-card.scss',
})
export class StatCard {
  readonly value = input.required<number>();
  readonly suffix = input<string>();
  readonly label = input.required<string>();
}
