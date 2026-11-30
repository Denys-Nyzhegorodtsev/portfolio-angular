// Libraries
import { Component, computed, input } from '@angular/core';

// Components
import { ExtBadge } from '@/components/atoms/ext-badge/ext-badge';

@Component({
  selector: 'button[appFileTab]',
  imports: [ExtBadge],
  host: { type: 'button', role: 'tab', '[attr.aria-selected]': 'selected()' },
  template: `
    <app-ext-badge [ext]="ext()" />
    {{ file() }}
  `,
  styleUrl: './file-tab.scss',
})
export class FileTab {
  readonly file = input.required<string>();
  readonly selected = input(false);

  protected readonly ext = computed(() => this.file().split('.').pop()!);
}
