// Libraries
import { Component, input } from '@angular/core';

// Components
import { SectionEyebrow } from '@/components/atoms/section-eyebrow/section-eyebrow';
import { LiveTicker } from '@/components/organisms/live-ticker/live-ticker';

// Types
import type { RealtimeContent } from './realtime-section.types';

@Component({
  selector: 'section[appRealtimeSection]',
  imports: [LiveTicker, SectionEyebrow],
  host: { class: 'flush' },
  template: `
    <div class="wrap rt">
      <div class="reveal">
        <app-section-eyebrow [text]="content().eyebrow" />
        <h2>{{ content().title }}</h2>
        <p>{{ content().text }}</p>
      </div>
      <app-live-ticker
        class="reveal"
        [connected]="content().connected"
        [head]="content().head"
        [note]="content().note"
      />
    </div>
  `,
  styleUrl: './realtime-section.scss',
})
export class RealtimeSection {
  readonly content = input.required<RealtimeContent>();
}
