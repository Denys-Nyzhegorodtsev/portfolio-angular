// Libraries
import { Component, computed, effect, inject, input } from '@angular/core';

// Services
import { Seo } from '@/services/seo';

// Components
import { CursorGlow } from '@/components/atoms/cursor-glow/cursor-glow';
import { ContactSection } from '@/components/organisms/contact-section/contact-section';
import { HeroSection } from '@/components/organisms/hero-section/hero-section';
import { InspectPanel } from '@/components/organisms/inspect-panel/inspect-panel';
import { RealtimeSection } from '@/components/organisms/realtime-section/realtime-section';
import { SiteFooter } from '@/components/organisms/site-footer/site-footer';
import { SiteNav } from '@/components/organisms/site-nav/site-nav';
import { SkillsSection } from '@/components/organisms/skills-section/skills-section';
import { SvgForceSection } from '@/components/organisms/svg-force-section/svg-force-section';
import { TechMarquee } from '@/components/organisms/tech-marquee/tech-marquee';
import { WorkSection } from '@/components/organisms/work-section/work-section';

// Content
import { getContent } from '@/content';

// Types
import type { Locale } from '@/config/i18n';

/** The whole page in one language. The route decides which. */
@Component({
  selector: 'app-site-page',
  imports: [
    ContactSection,
    CursorGlow,
    HeroSection,
    InspectPanel,
    RealtimeSection,
    SiteFooter,
    SiteNav,
    SkillsSection,
    SvgForceSection,
    TechMarquee,
    WorkSection,
  ],
  templateUrl: './site-page.html',
  styleUrl: './site-page.scss',
})
export class SitePage {
  readonly locale = input.required<Locale>();

  protected readonly content = computed(() => getContent(this.locale()));

  constructor() {
    const seo = inject(Seo);
    effect(() => seo.apply(this.locale()));
  }
}
