// Libraries
import { Component, input } from '@angular/core';

// Components
import { TechChip } from '@/components/atoms/tech-chip/tech-chip';

@Component({
  selector: 'app-chip-list',
  imports: [TechChip],
  template: `
    @for (item of items(); track item) {
      <app-tech-chip [label]="item" />
    }
  `,
  styleUrl: './chip-list.scss',
})
export class ChipList {
  readonly items = input.required<string[]>();
}
