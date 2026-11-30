// Libraries
import { Component, input } from '@angular/core';

/** File extension: ts, html, scss or anything else. */
@Component({
  selector: 'app-ext-badge',
  host: {
    '[class.html]': 'ext() === "html"',
    '[class.scss]': 'ext() === "scss"',
  },
  template: `{{ ext() }}`,
  styleUrl: './ext-badge.scss',
})
export class ExtBadge {
  readonly ext = input.required<string>();
}
