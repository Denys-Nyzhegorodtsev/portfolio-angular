// Libraries
import { Component, ElementRef, input, signal, viewChild } from '@angular/core';
import { prefersReducedMotion } from '@/lib/motion';

// Components
import { CloseButton } from '@/components/atoms/close-button/close-button';
import { PhotoPicture } from '@/components/atoms/photo-picture/photo-picture';

/** The photo in a native <dialog>: focus trap, Esc and the top layer for free. */
@Component({
  selector: 'app-photo-dialog',
  imports: [CloseButton, PhotoPicture],
  templateUrl: './photo-dialog.html',
  styleUrl: './photo-dialog.scss',
})
export class PhotoDialog {
  readonly alt = input.required<string>();
  readonly closeLabel = input.required<string>();

  private readonly dialogRef = viewChild.required<ElementRef<HTMLDialogElement>>('dialog');

  protected readonly closing = signal(false);

  open() {
    this.dialog.showModal();
  }

  /** Plays the zoom-out, then closes. */
  protected close() {
    if (!this.dialog.open || this.closing()) return;
    if (prefersReducedMotion()) return this.dialog.close();
    this.closing.set(true);
    setTimeout(() => this.dialog.close(), 200);
  }

  /** A click on the dialog itself (not on the photo) is a click on the backdrop. */
  protected closeOnBackdrop(e: Event) {
    if (e.target === this.dialog) this.close();
  }

  private get dialog() {
    return this.dialogRef().nativeElement;
  }
}
