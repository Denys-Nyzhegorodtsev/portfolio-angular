// Libraries
import { Component, input } from '@angular/core';

@Component({
  selector: 'app-marquee-item',
  template: `{{ label() }}`,
  styleUrl: './marquee-item.scss',
})
export class MarqueeItem {
  readonly label = input.required<string>();
}
