// Libraries
import { Component, input } from '@angular/core';
import { WINDOW_COLORS } from '@/lib/window-colors';

// Components
import { ColorDot } from '@/components/atoms/color-dot/color-dot';

/** Title bar of a drawn window. Its dots are only decoration. */
@Component({
  selector: 'app-window-bar',
  imports: [ColorDot],
  template: `
    @for (color of colors; track color) {
      <app-color-dot [color]="color" [size]="11" />
    }
    <span class="title">{{ heading() }}</span>
  `,
  styleUrl: './window-bar.scss',
})
export class WindowBar {
  readonly heading = input.required<string>();

  protected readonly colors = Object.values(WINDOW_COLORS);
}
