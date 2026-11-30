// Libraries
import { Component, input } from '@angular/core';

// Components
import { FooterColumn } from '@/components/molecules/footer-column/footer-column';
import { Logo } from '@/components/molecules/logo/logo';
import { SocialLink } from '@/components/molecules/social-link/social-link';
import { FrameworkSwitcher } from '@/components/organisms/framework-switcher/framework-switcher';

// Content
import { EMAIL, LINKS } from '@/content/contacts';

// Types
import type { Locale } from '@/config/i18n';
import type { FooterContent } from './site-footer.types';

@Component({
  selector: 'footer[appSiteFooter]',
  imports: [FooterColumn, FrameworkSwitcher, Logo, SocialLink],
  host: { 'data-inspect': 'footer' },
  templateUrl: './site-footer.html',
  styleUrl: './site-footer.scss',
})
export class SiteFooter {
  readonly locale = input.required<Locale>();
  readonly content = input.required<FooterContent>();

  protected readonly email = EMAIL;
  protected readonly links = LINKS;
  protected readonly year = new Date().getFullYear();
}
