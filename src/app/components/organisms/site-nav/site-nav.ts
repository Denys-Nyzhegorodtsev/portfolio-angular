// Libraries
import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';

// Components
import { NavLink } from '@/components/atoms/nav-link/nav-link';
import { InspectToggle } from '@/components/molecules/inspect-toggle/inspect-toggle';
import { LangSwitcher } from '@/components/molecules/lang-switcher/lang-switcher';
import { Logo } from '@/components/molecules/logo/logo';
import { ThemeSwitcher } from '@/components/molecules/theme-switcher/theme-switcher';
import { FrameworkSwitcher } from '@/components/organisms/framework-switcher/framework-switcher';

// Types
import type { Locale } from '@/config/i18n';
import type { NavContent, NavSection } from './site-nav.types';

const SECTIONS: NavSection[] = ['svgforce', 'work', 'skills', 'contact'];

@Component({
  selector: 'header[appSiteNav]',
  imports: [
    FrameworkSwitcher,
    InspectToggle,
    LangSwitcher,
    Logo,
    NavLink,
    RouterLink,
    ThemeSwitcher,
  ],
  host: { 'data-inspect': 'nav' },
  templateUrl: './site-nav.html',
  styleUrl: './site-nav.scss',
})
export class SiteNav {
  readonly locale = input.required<Locale>();
  readonly content = input.required<NavContent>();

  protected readonly sections = SECTIONS;
}
