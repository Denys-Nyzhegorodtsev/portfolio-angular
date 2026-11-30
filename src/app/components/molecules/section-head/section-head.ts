// Libraries
import { Component, input } from '@angular/core';

// Components
import { SectionEyebrow } from '@/components/atoms/section-eyebrow/section-eyebrow';

@Component({
  selector: 'app-section-head',
  imports: [SectionEyebrow],
  template: `
    <app-section-eyebrow [text]="eyebrow()" />
    <h2 class="title">{{ heading() }}</h2>
    @if (text(); as text) {
      <p class="text">{{ text }}</p>
    }
  `,
  styleUrl: './section-head.scss',
})
export class SectionHead {
  readonly eyebrow = input.required<string>();
  readonly heading = input.required<string>();
  readonly text = input<string>();
}
