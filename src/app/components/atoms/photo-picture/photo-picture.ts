// Libraries
import { Component, computed, input } from '@angular/core';

// Types
import type { ImageFormat } from './photo-picture.types';

const srcset = (ext: ImageFormat, responsive: boolean) =>
  responsive
    ? `/images/me/me-360.${ext} 360w, /images/me/me-720.${ext} 720w`
    : `/images/me/me-360.${ext}`;

/**
 * The owner's photo, 4:5. AVIF with a WebP fallback, two widths each.
 * It fills its host; the parent decides the size and the crop.
 */
@Component({
  selector: 'app-photo-picture',
  template: `
    <picture>
      <source type="image/avif" [attr.srcset]="avif()" [attr.sizes]="sizes()" />
      <!-- loading comes before src, or Safari may start loading the wrong file -->
      <img
        [attr.loading]="lazy() ? 'lazy' : null"
        [attr.srcset]="webp()"
        [attr.sizes]="sizes()"
        [attr.src]="src()"
        [attr.alt]="alt()"
        [attr.width]="sizes() ? 720 : 360"
        [attr.height]="sizes() ? 900 : 450"
        decoding="async"
      />
    </picture>
  `,
  styleUrl: './photo-picture.scss',
})
export class PhotoPicture {
  readonly alt = input.required<string>();
  /** `sizes` of the image; without it only the small file is used */
  readonly sizes = input<string>();
  readonly lazy = input(false);

  protected readonly avif = computed(() => srcset('avif', !!this.sizes()));
  protected readonly webp = computed(() => srcset('webp', !!this.sizes()));
  protected readonly src = computed(() => `/images/me/me-${this.sizes() ? 720 : 360}.webp`);
}
