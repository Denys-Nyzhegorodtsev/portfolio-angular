// Libraries
import { Component, inject, input } from '@angular/core';

// Services
import { ThemeSwitch } from '@/services/theme-switch';

// Components
import { AppIcon } from '@/components/atoms/app-icon/app-icon';
import { IconButton } from '@/components/atoms/icon-button/icon-button';

@Component({
  selector: 'app-theme-switcher',
  imports: [AppIcon, IconButton],
  template: `
    <button
      appIconButton
      type="button"
      [attr.aria-label]="label()"
      [attr.title]="label()"
      (click)="theme.toggle()"
    >
      <!-- the icon shows the theme you will switch to; CSS picks one, so SSR and client agree -->
      <svg appIcon class="sun" name="sun"></svg>
      <svg appIcon class="moon" name="moon"></svg>
    </button>
  `,
  styleUrl: './theme-switcher.scss',
})
export class ThemeSwitcher {
  readonly label = input.required<string>();

  protected readonly theme = inject(ThemeSwitch);
}
