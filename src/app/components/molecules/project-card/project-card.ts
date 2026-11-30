// Libraries
import { Component, input } from '@angular/core';
import { Tilt } from '@/lib/tilt';

// Components
import { PeriodLabel } from '@/components/atoms/period-label/period-label';
import { ChipList } from '@/components/molecules/chip-list/chip-list';

// Types
import type { ProjectInfo } from './project-card.types';

@Component({
  selector: 'article[appProjectCard]',
  imports: [ChipList, PeriodLabel],
  hostDirectives: [Tilt],
  host: { class: 'reveal', 'data-inspect': 'card', '[class.wide]': 'project().wide' },
  template: `
    <div class="top">
      <h3 class="title">{{ project().name }}</h3>
      <app-period-label [text]="project().when" />
    </div>
    <div class="role">{{ project().role }}</div>
    <p class="text">{{ project().text }}</p>
    <app-chip-list class="tech" [items]="project().stack" />
  `,
  styleUrl: './project-card.scss',
})
export class ProjectCard {
  readonly project = input.required<ProjectInfo>();
}
