// Libraries
import { Component, computed, input } from '@angular/core';
import { uniqueId } from '@/lib/unique-id';

// Types
import type { LogoId } from './framework-logo.types';

const VIEW_BOXES: Record<LogoId, string> = {
  nuxt: '0 0 300 200',
  next: '0 0 24 24',
  angular: '0 0 222.077 235.073',
};

/** Logo mark of a framework in its brand colours. Next.js has none, so its mark takes the text colour. */
@Component({
  selector: 'svg[appFrameworkLogo]',
  host: {
    'aria-hidden': 'true',
    '[class]': 'framework()',
    '[attr.viewBox]': 'viewBox()',
  },
  templateUrl: './framework-logo.html',
  styleUrl: './framework-logo.scss',
})
export class FrameworkLogo {
  readonly framework = input.required<LogoId>();

  protected readonly viewBox = computed(() => VIEW_BOXES[this.framework()]);
  protected readonly gradId = uniqueId('angular-grad');
  protected readonly gradient = `url(#${this.gradId})`;
}
