// Libraries
import { Component, input } from '@angular/core';

@Component({
  selector: 'li[appCheckItem]',
  template: `{{ text() }}`,
  styleUrl: './check-item.scss',
})
export class CheckItem {
  readonly text = input.required<string>();
}
