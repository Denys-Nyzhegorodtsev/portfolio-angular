// Libraries
import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';

// Components
import { MagneticButton } from '@/components/atoms/magnetic-button/magnetic-button';
import { RichText } from '@/components/atoms/rich-text/rich-text';
import { VectorField } from '@/components/atoms/vector-field/vector-field';
import { CvMenu } from '@/components/molecules/cv-menu/cv-menu';
import { HeroAvatar } from '@/components/molecules/hero-avatar/hero-avatar';
import { HeroPortrait } from '@/components/molecules/hero-portrait/hero-portrait';
import { PhotoDialog } from '@/components/molecules/photo-dialog/photo-dialog';
import { SourceButton } from '@/components/molecules/source-button/source-button';
import { StatusPill } from '@/components/molecules/status-pill/status-pill';
import { TypedRole } from '@/components/molecules/typed-role/typed-role';
import { HeroStats } from '@/components/organisms/hero-stats/hero-stats';

// Content
import { CV_FILES } from '@/content/cv';

// Types
import type { HeroContent } from './hero-section.types';

@Component({
  selector: 'section[appHeroSection]',
  imports: [
    CvMenu,
    HeroAvatar,
    HeroPortrait,
    HeroStats,
    MagneticButton,
    PhotoDialog,
    RichText,
    RouterLink,
    SourceButton,
    StatusPill,
    TypedRole,
    VectorField,
  ],
  host: { 'data-inspect': 'hero' },
  templateUrl: './hero-section.html',
  styleUrl: './hero-section.scss',
})
export class HeroSection {
  readonly content = input.required<HeroContent>();

  protected readonly cvFiles = CV_FILES;
}
