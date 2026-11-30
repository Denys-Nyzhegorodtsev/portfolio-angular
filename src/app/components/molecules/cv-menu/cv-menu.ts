// Libraries
import { Component, effect, ElementRef, inject, input, signal, viewChild } from '@angular/core';
import { uniqueId } from '@/lib/unique-id';

// Components
import { AppIcon } from '@/components/atoms/app-icon/app-icon';
import { MagneticButton } from '@/components/atoms/magnetic-button/magnetic-button';

// Types
import type { CvFiles } from './cv-menu.types';

/** One "Download CV" button that opens a short list of the CVs to pick from. */
@Component({
  selector: 'app-cv-menu',
  imports: [AppIcon, MagneticButton],
  host: { 'data-inspect': 'cvMenu', '(keydown.escape)': 'onEscape()' },
  templateUrl: './cv-menu.html',
  styleUrl: './cv-menu.scss',
})
export class CvMenu {
  readonly label = input.required<string>();
  readonly files = input.required<CvFiles>();

  private readonly root = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
  private readonly trigger = viewChild.required('trigger', { read: ElementRef });

  protected readonly listId = uniqueId('cv-list');
  protected readonly isOpen = signal(false);

  constructor() {
    // a click or a focus anywhere outside closes the list
    effect((onCleanup) => {
      if (!this.isOpen()) return;
      const onOutside = (e: Event) => {
        if (!this.root.contains(e.target as Node)) this.isOpen.set(false);
      };
      document.addEventListener('pointerdown', onOutside);
      document.addEventListener('focusin', onOutside);
      onCleanup(() => {
        document.removeEventListener('pointerdown', onOutside);
        document.removeEventListener('focusin', onOutside);
      });
    });
  }

  protected toggle() {
    this.isOpen.update((open) => !open);
  }

  protected onEscape() {
    if (!this.isOpen()) return;
    this.isOpen.set(false);
    this.trigger().nativeElement.focus();
  }
}
