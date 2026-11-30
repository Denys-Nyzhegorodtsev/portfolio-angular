// Libraries
import { Component, input } from '@angular/core';

// Components
import { CodeTag } from '@/components/atoms/code-tag/code-tag';
import { ChipList } from '@/components/molecules/chip-list/chip-list';

@Component({
  selector: 'app-skill-card',
  imports: [ChipList, CodeTag],
  template: `
    <h3 class="title">{{ heading() }} <code appCodeTag [label]="tag()"></code></h3>
    <app-chip-list [items]="items()" />
  `,
  styleUrl: './skill-card.scss',
})
export class SkillCard {
  readonly heading = input.required<string>();
  readonly tag = input.required<string>();
  readonly items = input.required<string[]>();
}
