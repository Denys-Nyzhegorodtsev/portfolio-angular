// Libraries
import { Component, computed, effect, ElementRef, inject, input } from '@angular/core';
import { DomSanitizer } from '@angular/platform-browser';

/** Highlighted source with line numbers. */
@Component({
  selector: 'app-code-view',
  template: `
    <div class="ln">{{ numbers() }}</div>
    <pre class="code" [innerHTML]="code()"></pre>
  `,
  styleUrl: './code-view.scss',
})
export class CodeView {
  /** Output of highlight(), which escapes the source */
  readonly html = input.required<string>();
  readonly lines = input.required<number>();
  /** A different file starts from its first line */
  readonly file = input.required<string>();

  private readonly sanitizer = inject(DomSanitizer);
  private readonly view = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;

  protected readonly code = computed(() => this.sanitizer.bypassSecurityTrustHtml(this.html()));
  protected readonly numbers = computed(() =>
    Array.from({ length: this.lines() }, (_, i) => i + 1).join('\n'),
  );

  constructor() {
    effect(() => {
      this.file();
      this.view.scrollTop = 0;
    });
  }
}
