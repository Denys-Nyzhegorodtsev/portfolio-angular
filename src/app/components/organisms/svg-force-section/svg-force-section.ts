// Libraries
import { Component, input } from '@angular/core';

// Components
import { CheckItem } from '@/components/atoms/check-item/check-item';
import { SectionEyebrow } from '@/components/atoms/section-eyebrow/section-eyebrow';
import { ChipList } from '@/components/molecules/chip-list/chip-list';
import { ConverterDemo } from '@/components/organisms/converter-demo/converter-demo';

// Types
import type { SvgForceContent } from './svg-force-section.types';

@Component({
  selector: 'section[appSvgForceSection]',
  imports: [CheckItem, ChipList, ConverterDemo, SectionEyebrow],
  host: { id: 'svgforce' },
  template: `
    <div class="wrap feature">
      <div class="reveal" data-inspect="svgforce">
        <app-section-eyebrow [text]="content().eyebrow" />
        <h3>{{ content().title }}</h3>
        <p>{{ content().text }}</p>
        <ul class="checks">
          @for (check of content().checks; track check) {
            <li appCheckItem [text]="check"></li>
          }
        </ul>
        <app-chip-list class="tech" [items]="content().stack" />
      </div>
      <app-converter-demo class="reveal" [previewLabel]="content().previewLabel" />
    </div>
  `,
  styleUrl: './svg-force-section.scss',
})
export class SvgForceSection {
  readonly content = input.required<SvgForceContent>();
}
