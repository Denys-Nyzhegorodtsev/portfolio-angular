// Libraries
import { Component, input, output } from '@angular/core';

// Components
import { PhotoPicture } from '@/components/atoms/photo-picture/photo-picture';

/**
 * On narrow screens the big portrait would push the name down, so the hero
 * shows a small round avatar next to the first name instead. Tapping it opens
 * the photo.
 */
@Component({
  selector: 'app-hero-avatar',
  imports: [PhotoPicture],
  host: { 'data-inspect': 'avatar' },
  template: `
    <button type="button" class="avatar" [attr.aria-label]="label()" (click)="show.emit()">
      <span class="face">
        <app-photo-picture class="pic" alt="" [lazy]="true" />
      </span>
    </button>
  `,
  styleUrl: './hero-avatar.scss',
})
export class HeroAvatar {
  readonly label = input.required<string>();

  readonly show = output();
}
