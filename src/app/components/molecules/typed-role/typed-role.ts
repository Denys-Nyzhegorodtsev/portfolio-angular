// Libraries
import { Component, input } from '@angular/core';
import { typingEffect } from '@/lib/typing-effect';

@Component({
  selector: 'p[appTypedRole]',
  host: { 'data-inspect': 'typing', 'aria-live': 'polite' },
  template: `
    <span class="kw">const</span>&ngsp;<span class="fn">role</span> =&ngsp;<span class="str"
      >"{{ text() }}"</span
    ><span class="caret"></span>
  `,
  styleUrl: './typed-role.scss',
})
export class TypedRole {
  readonly words = input.required<string[]>();

  protected readonly text = typingEffect(this.words);
}
