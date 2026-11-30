// Libraries
import { Component, input } from '@angular/core';

// Components
import { StatCard } from '@/components/molecules/stat-card/stat-card';

// Types
import type { HeroStatList } from './hero-stats.types';

@Component({
  selector: 'app-hero-stats',
  imports: [StatCard],
  host: { 'data-inspect': 'stats' },
  template: `
    @for (stat of stats(); track stat.label) {
      <app-stat-card [value]="stat.value" [suffix]="stat.suffix" [label]="stat.label" />
    }
  `,
  styleUrl: './hero-stats.scss',
})
export class HeroStats {
  readonly stats = input.required<HeroStatList>();
}
