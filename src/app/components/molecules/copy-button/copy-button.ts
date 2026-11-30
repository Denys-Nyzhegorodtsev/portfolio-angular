// Libraries
import { Component, input, signal } from '@angular/core';

// Components
import { MiniButton } from '@/components/atoms/mini-button/mini-button';

/** Copies `text` and says so for a moment. */
@Component({
  selector: 'app-copy-button',
  imports: [MiniButton],
  template: `
    <button appMiniButton type="button" (click)="copy()">
      {{ copied() ? copiedLabel() : label() }}
    </button>
  `,
  styleUrl: './copy-button.scss',
})
export class CopyButton {
  readonly text = input.required<string>();
  readonly label = input.required<string>();
  readonly copiedLabel = input.required<string>();
  /** Where to go when the browser doesn't let the page copy */
  readonly fallbackHref = input.required<string>();

  protected readonly copied = signal(false);

  protected async copy() {
    try {
      await navigator.clipboard.writeText(this.text());
      this.copied.set(true);
      setTimeout(() => this.copied.set(false), 1500);
    } catch {
      location.assign(this.fallbackHref());
    }
  }
}
