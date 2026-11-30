// Libraries
import { Component, computed, input } from '@angular/core';
import { currentUrl } from '@/lib/current-url';

// Config
import { CURRENT, FRAMEWORKS } from '@/config/frameworks';

// Components
import { FrameworkOption } from '@/components/molecules/framework-option/framework-option';

// Types
import type { FrameworkItem } from './framework-switcher.types';

@Component({
  selector: 'app-framework-switcher',
  imports: [FrameworkOption],
  host: { role: 'group', 'data-inspect': 'framework', '[attr.aria-label]': 'label()' },
  templateUrl: './framework-switcher.html',
  styleUrl: './framework-switcher.scss',
})
export class FrameworkSwitcher {
  readonly label = input.required<string>();
  readonly soonLabel = input.required<string>();
  readonly hereLabel = input.required<string>();

  private readonly url = currentUrl();

  // links to another build keep the language and the section
  protected readonly items = computed(() =>
    FRAMEWORKS.map((f): FrameworkItem => {
      const active = f.id === CURRENT.id;
      const href = !active && f.url ? f.url + this.url() : null;
      const hint = active
        ? `${this.hereLabel()}: ${f.label}`
        : href
          ? f.label
          : `${f.label}: ${this.soonLabel()}`;
      return { ...f, active, href, hint };
    }),
  );
}
