// Libraries
import { Component, input } from '@angular/core';

@Component({
  selector: 'button[appCodeTab]',
  host: { type: 'button', role: 'tab', '[attr.aria-selected]': 'selected()' },
  template: `{{ label() }}`,
  styleUrl: './code-tab.scss',
})
export class CodeTab {
  readonly label = input.required<string>();
  readonly selected = input(false);
}
