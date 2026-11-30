// Libraries
import { Component, input } from '@angular/core';

/** Small "// label" above a section title. */
@Component({
  selector: 'app-section-eyebrow',
  template: `{{ text() }}`,
  styleUrl: './section-eyebrow.scss',
})
export class SectionEyebrow {
  readonly text = input.required<string>();
}
