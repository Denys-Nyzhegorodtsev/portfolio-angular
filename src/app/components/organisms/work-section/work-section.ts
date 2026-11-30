// Libraries
import { Component, input } from '@angular/core';

// Components
import { EarlierJob } from '@/components/molecules/earlier-job/earlier-job';
import { ProjectCard } from '@/components/molecules/project-card/project-card';
import { SectionHead } from '@/components/molecules/section-head/section-head';

// Types
import type { WorkContent } from './work-section.types';

@Component({
  selector: 'section[appWorkSection]',
  imports: [EarlierJob, ProjectCard, SectionHead],
  host: { id: 'work', class: 'flush' },
  templateUrl: './work-section.html',
  styleUrl: './work-section.scss',
})
export class WorkSection {
  readonly content = input.required<WorkContent>();
}
