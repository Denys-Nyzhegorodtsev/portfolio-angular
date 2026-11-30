// Libraries
import { Component, input } from '@angular/core';

@Component({
  selector: 'app-hint-toast',
  host: { '[class.on]': 'visible()' },
  template: `{{ text() }}`,
  styleUrl: './hint-toast.scss',
})
export class HintToast {
  readonly text = input.required<string>();
  readonly visible = input(false);
}
