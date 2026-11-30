// Libraries
import { Component, computed, input } from '@angular/core';
import { RouterLink } from '@angular/router';

// Config
import { otherLocale } from '@/config/i18n';

// Components
import { IconButton } from '@/components/atoms/icon-button/icon-button';

// Types
import type { Locale } from '@/config/i18n';

@Component({
  selector: 'app-lang-switcher',
  imports: [IconButton, RouterLink],
  template: `
    @let lang = other();
    <a
      appIconButton
      [routerLink]="lang.path"
      [attr.hreflang]="lang.language"
      [attr.title]="lang.name"
      [attr.aria-label]="label() + ': ' + lang.name"
    >
      {{ lang.code.toUpperCase() }}
    </a>
  `,
  styleUrl: './lang-switcher.scss',
})
export class LangSwitcher {
  readonly locale = input.required<Locale>();
  readonly label = input.required<string>();

  protected readonly other = computed(() => otherLocale(this.locale()));
}
