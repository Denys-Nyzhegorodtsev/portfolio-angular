// Libraries
import { Component, inject, input } from '@angular/core';

// Services
import { Inspect } from '@/services/inspect';

// Components
import { AppIcon } from '@/components/atoms/app-icon/app-icon';
import { MagneticButton } from '@/components/atoms/magnetic-button/magnetic-button';

/** Opens Inspect mode on the block with this `data-inspect` key. */
@Component({
  selector: 'app-source-button',
  imports: [AppIcon, MagneticButton],
  template: `
    <button appMagneticButton type="button" data-inspect-toggle (click)="inspect.open(block())">
      <svg appIcon name="code"></svg>
      {{ label() }}
    </button>
  `,
  styleUrl: './source-button.scss',
})
export class SourceButton {
  readonly block = input.required<string>();
  readonly label = input.required<string>();

  protected readonly inspect = inject(Inspect);
}
