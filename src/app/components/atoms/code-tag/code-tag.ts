// Libraries
import { Component, input } from '@angular/core';

@Component({
  selector: 'code[appCodeTag]',
  template: `{{ label() }}`,
  styleUrl: './code-tag.scss',
})
export class CodeTag {
  readonly label = input.required<string>();
}
