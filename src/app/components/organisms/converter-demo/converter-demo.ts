// Libraries
import {
  afterRenderEffect,
  Component,
  computed,
  ElementRef,
  inject,
  input,
  viewChild,
} from '@angular/core';
import { DomSanitizer } from '@angular/platform-browser';
import { inBrowser } from '@/lib/in-browser';
import { CARET } from '@/lib/type-to';

// Services
import { ConverterStory } from '@/services/converter-story';
import { Highlighter } from '@/services/highlighter';

// Components
import { CodeTab } from '@/components/atoms/code-tab/code-tab';
import { IconPreview } from '@/components/atoms/icon-preview/icon-preview';
import { StepNav } from '@/components/molecules/step-nav/step-nav';
import { WindowBar } from '@/components/molecules/window-bar/window-bar';

// Content
import { FILES, STEPS } from '@/content/snippets';

/** The SVGForce story on a loop: see services/converter-story.ts. */
@Component({
  selector: 'app-converter-demo',
  imports: [CodeTab, IconPreview, StepNav, WindowBar],
  providers: [ConverterStory],
  host: {
    'data-inspect': 'converter',
    '(pointerenter)': 'story.pause()',
    '(pointerleave)': 'story.leave()',
    '(focusin)': 'story.pause()',
    '(focusout)': 'onFocusOut($event)',
  },
  templateUrl: './converter-demo.html',
  styleUrl: './converter-demo.scss',
})
export class ConverterDemo {
  readonly previewLabel = input.required<string>();

  private readonly sanitizer = inject(DomSanitizer);
  private readonly highlighter = inject(Highlighter);
  private readonly root = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
  private readonly pre = viewChild.required<ElementRef<HTMLPreElement>>('pre');

  protected readonly story = inject(ConverterStory);
  protected readonly files = FILES;
  protected readonly tab = computed(() => this.story.state().tab);
  protected readonly step = computed(() => STEPS[this.story.state().stepIndex]);

  /** Highlighted code, with the caret marker turned into a blinking caret */
  protected readonly html = computed(() => {
    const { lang } = FILES.find((f) => f.id === this.tab())!;
    const html = this.highlighter
      .highlight(this.story.state().code, lang)
      .replace(CARET, '<span class="caret"></span>');
    // highlight() escapes the code
    return this.sanitizer.bypassSecurityTrustHtml(html);
  });

  constructor() {
    inBrowser(() => {
      this.highlighter.load();
      return this.story.start();
    });

    // keep the cursor in view while long code is typed
    afterRenderEffect(() => {
      this.html();
      const pre = this.pre().nativeElement;
      const caret = pre.querySelector<HTMLElement>('.caret');
      if (caret) pre.scrollTop = Math.max(0, caret.offsetTop - pre.clientHeight / 2);
    });
  }

  protected onFocusOut(e: FocusEvent) {
    // moving focus between the demo's own buttons is not leaving
    if (!this.root.contains(e.relatedTarget as Node | null)) this.story.leave();
  }
}
