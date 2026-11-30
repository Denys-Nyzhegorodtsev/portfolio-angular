// Libraries
import { Component, input } from '@angular/core';

// Components
import { SectionHead } from '@/components/molecules/section-head/section-head';
import { SkillCard } from '@/components/molecules/skill-card/skill-card';

// Types
import type { SkillsContent } from './skills-section.types';

@Component({
  selector: 'section[appSkillsSection]',
  imports: [SectionHead, SkillCard],
  host: { id: 'skills', class: 'flush' },
  template: `
    <div class="wrap">
      <app-section-head class="reveal" [eyebrow]="content().eyebrow" [heading]="content().title" />
      <div class="skills" data-inspect="skills">
        @for (group of content().groups; track group.tag) {
          <app-skill-card
            class="reveal"
            [heading]="group.title"
            [tag]="group.tag"
            [items]="group.items"
          />
        }
      </div>
    </div>
  `,
  styleUrl: './skills-section.scss',
})
export class SkillsSection {
  readonly content = input.required<SkillsContent>();
}
