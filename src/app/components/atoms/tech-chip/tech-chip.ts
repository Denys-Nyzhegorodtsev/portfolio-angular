// Libraries
import { Component, input } from '@angular/core';

@Component({
  selector: 'app-tech-chip',
  template: `{{ label() }}`,
  styleUrl: './tech-chip.scss',
})
export class TechChip {
  readonly label = input.required<string>();
}
