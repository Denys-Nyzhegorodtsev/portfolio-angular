// Libraries
import { Component, input } from '@angular/core';

// Components
import { ColorDot } from '@/components/atoms/color-dot/color-dot';
import { PhotoPicture } from '@/components/atoms/photo-picture/photo-picture';

/** ~330 px next to the name. Hidden on narrow screens, where "1px" makes it pick
 * the small file the avatar uses anyway, so nothing extra is downloaded. */
const SIZES = '(max-width: 1080px) 1px, 330px';

/**
 * The owner's portrait: a 4:5 crop in a gradient frame that matches the name,
 * with a soft glow behind it.
 */
@Component({
  selector: 'figure[appHeroPortrait]',
  imports: [ColorDot, PhotoPicture],
  host: { 'data-inspect': 'portrait' },
  template: `
    <div class="frame">
      <app-photo-picture class="pic" [alt]="alt()" [sizes]="sizes" />
    </div>
    <figcaption class="tag" aria-hidden="true">
      <app-color-dot color="var(--accent-3)" [size]="6" pulse="var(--up)" />
      ~/me.avif
    </figcaption>
  `,
  styleUrl: './hero-portrait.scss',
})
export class HeroPortrait {
  readonly alt = input.required<string>();

  protected readonly sizes = SIZES;
}
