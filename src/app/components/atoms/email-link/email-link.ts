// Libraries
import { Component, computed, input } from '@angular/core';

@Component({
  selector: 'a[appEmailLink]',
  host: { '[attr.href]': '"mailto:" + email()' },
  // if it must wrap (very narrow phones), wrap after the @
  template: `{{ parts()[0] }}&#64;<wbr />{{ parts()[1] }}`,
  styleUrl: './email-link.scss',
})
export class EmailLink {
  readonly email = input.required<string>();

  protected readonly parts = computed(() => this.email().split('@'));
}
