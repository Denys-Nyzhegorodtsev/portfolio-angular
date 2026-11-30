// Libraries
import { Component, input } from '@angular/core';

@Component({
  selector: 'kbd[appKbdKey]',
  template: `{{ label() }}`,
  styleUrl: './kbd-key.scss',
})
export class KbdKey {
  readonly label = input.required<string>();
}
