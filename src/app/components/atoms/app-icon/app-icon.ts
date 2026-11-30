// Libraries
import { Component, computed, input } from '@angular/core';
import { ICONS } from '@/lib/icons';

// Types
import type { IconName } from '@/lib/icons';

/** A line icon: <svg appIcon name="email"></svg> */
@Component({
  selector: 'svg[appIcon]',
  host: {
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    'stroke-width': '2',
    'stroke-linecap': 'round',
    'stroke-linejoin': 'round',
    'aria-hidden': 'true',
    '[attr.width]': 'size()',
    '[attr.height]': 'size()',
  },
  template: `
    @let shape = icon();
    @if (shape.rect; as r) {
      <svg:rect
        [attr.x]="r.x"
        [attr.y]="r.y"
        [attr.width]="r.width"
        [attr.height]="r.height"
        [attr.rx]="r.rx"
      />
    }
    @if (shape.circle; as c) {
      <svg:circle [attr.cx]="c.cx" [attr.cy]="c.cy" [attr.r]="c.r" />
    }
    <svg:path [attr.d]="shape.path" [attr.stroke-linejoin]="shape.miter ? 'miter' : null" />
  `,
})
export class AppIcon {
  readonly name = input.required<IconName>();
  readonly size = input(18);

  protected readonly icon = computed(() => ICONS[this.name()]);
}
