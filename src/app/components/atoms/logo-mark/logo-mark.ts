// Libraries
import { Component } from '@angular/core';
import { uniqueId } from '@/lib/unique-id';

/**
 * D and N drawn as one stroke: the right side of D is the first stem of N.
 * The stroke uses the hero name's gradient; the node at the end pops in
 * after the line is drawn, like an active point in a vector editor.
 */
@Component({
  selector: 'svg[appLogoMark]',
  host: { viewBox: '0 0 32 32', fill: 'none', 'aria-hidden': 'true' },
  template: `
    <svg:defs>
      <svg:linearGradient [attr.id]="gradId" x1="0" y1="0" x2="1" y2="0.35">
        <svg:stop offset="0" class="stop1" />
        <svg:stop offset="0.5" class="stop2" />
        <svg:stop offset="1" class="stop3" />
      </svg:linearGradient>
    </svg:defs>
    <svg:path
      class="stroke"
      [attr.stroke]="stroke"
      pathLength="1"
      d="M17 6H5v20h4a8 8 0 0 0 8-8V6l9 20V9.5"
    />
    <svg:circle class="node" cx="26" cy="6" r="2.4" />
  `,
  styleUrl: './logo-mark.scss',
})
export class LogoMark {
  protected readonly gradId = uniqueId('logo-grad');
  protected readonly stroke = `url(#${this.gradId})`;
}
