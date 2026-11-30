// Libraries
import { Component, inject, input } from '@angular/core';

// Services
import { Inspect } from '@/services/inspect';

// Components
import { AppIcon } from '@/components/atoms/app-icon/app-icon';
import { IconButton } from '@/components/atoms/icon-button/icon-button';
import { KbdKey } from '@/components/atoms/kbd-key/kbd-key';

/** "I" toggles Inspect mode, Esc leaves it. */
@Component({
  selector: 'app-inspect-toggle',
  imports: [AppIcon, IconButton, KbdKey],
  host: { '(window:keydown)': 'onKey($event)' },
  template: `
    <button
      appIconButton
      type="button"
      class="inspect-btn"
      data-inspect-toggle
      [attr.aria-pressed]="inspect.on()"
      [attr.title]="hint()"
      (click)="inspect.toggle()"
    >
      <svg appIcon name="inspect"></svg>
      <span>{{ label() }}</span>
      <kbd appKbdKey class="hide-sm" [label]="'I'"></kbd>
    </button>
  `,
  styleUrl: './inspect-toggle.scss',
})
export class InspectToggle {
  readonly label = input.required<string>();
  readonly hint = input.required<string>();

  protected readonly inspect = inject(Inspect);

  protected onKey(e: KeyboardEvent) {
    if ((e.target as Element).closest?.('input, textarea, [contenteditable]')) return;
    if (e.key === 'Escape' && this.inspect.on()) this.inspect.toggle(false);
    else if (e.key.toLowerCase() === 'i' && !e.metaKey && !e.ctrlKey && !e.altKey) {
      this.inspect.toggle();
    }
  }
}
