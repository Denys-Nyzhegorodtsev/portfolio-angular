// Libraries
import { Component, computed, input } from '@angular/core';

/** Copy from content/*.ts where <b>…</b> marks the important words. */
@Component({
  selector: 'p[appRichText]',
  // one line: a line break here would become a space on the page
  // prettier-ignore
  template: `@for (part of parts(); track $index) {@if ($odd) {<b>{{ part }}</b>} @else {<ng-container>{{ part }}</ng-container>}}`,
  styleUrl: './rich-text.scss',
})
export class RichText {
  readonly text = input.required<string>();

  /** Every second part is bold */
  protected readonly parts = computed(() => this.text().split(/<\/?b>/));
}
