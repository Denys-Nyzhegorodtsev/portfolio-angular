// Libraries
import { Component, computed, input } from '@angular/core';
import { RouterLink } from '@angular/router';

// Config
import { LOCALES } from '@/config/i18n';

// Components
import { LogoMark } from '@/components/atoms/logo-mark/logo-mark';

// Types
import type { Locale } from '@/config/i18n';

@Component({
  selector: 'app-logo',
  imports: [LogoMark, RouterLink],
  template: `
    <a class="logo" [routerLink]="home()" aria-label="Denys Nyzhehorodtsev, home">
      <svg appLogoMark></svg>
      <span>denys<span class="tld">.dev</span></span>
    </a>
  `,
  styleUrl: './logo.scss',
})
export class Logo {
  readonly locale = input.required<Locale>();

  protected readonly home = computed(() => LOCALES[this.locale()].path);
}
