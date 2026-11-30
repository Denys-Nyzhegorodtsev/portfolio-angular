// Libraries
import {
  Component,
  computed,
  effect,
  ElementRef,
  inject,
  input,
  linkedSignal,
  resource,
  signal,
  untracked,
  viewChild,
} from '@angular/core';
import { inBrowser } from '@/lib/in-browser';
import { blocks, loadSource } from '@/inspect/registry';

// Config
import { CURRENT } from '@/config/frameworks';

// Services
import { Highlighter, langLabel, langOf } from '@/services/highlighter';
import { Inspect } from '@/services/inspect';

// Components
import { BlockOutline } from '@/components/atoms/block-outline/block-outline';
import { HintToast } from '@/components/atoms/hint-toast/hint-toast';
import { CodeView } from '@/components/molecules/code-view/code-view';
import { FileTab } from '@/components/molecules/file-tab/file-tab';
import { WindowControls } from '@/components/molecules/window-controls/window-controls';

// Types
import type { InspectUi, WindowSize } from './inspect-panel.types';

const fileName = (f: string) => f.split('/').pop()!;

const findBlock = (el: EventTarget | null) =>
  (el as Element | null)?.closest?.<HTMLElement>('[data-inspect]:not([data-inspect="inspect"])') ??
  null;

const sameBox = (a: DOMRect | null, b: DOMRect | null) =>
  a === b ||
  (!!a && !!b && a.x === b.x && a.y === b.y && a.width === b.width && a.height === b.height);

/**
 * Inspect mode. While it is on, hovering any [data-inspect] block outlines it
 * and opens its real source files, loaded from inspect/registry.ts. A click
 * pins the block so the panel can be scrolled; Esc or the toolbar leaves.
 */
@Component({
  selector: 'app-inspect-panel',
  imports: [BlockOutline, CodeView, FileTab, HintToast, WindowControls],
  templateUrl: './inspect-panel.html',
  styleUrl: './inspect-panel.scss',
})
export class InspectPanel {
  readonly ui = input.required<InspectUi>();

  protected readonly inspect = inject(Inspect);
  private readonly highlighter = inject(Highlighter);
  private readonly ide = viewChild.required<ElementRef<HTMLElement>>('ide');

  /** The element on the page that is outlined */
  private target: HTMLElement | null = null;

  protected readonly framework = CURRENT.label;
  protected readonly fileName = fileName;
  protected readonly hintOver = signal(false);
  protected readonly box = signal<DOMRect | null>(null, { equal: sameBox });
  protected readonly size = signal<WindowSize>('normal');

  protected readonly block = computed(() => {
    const key = this.inspect.current();
    return key ? (blocks[key] ?? null) : null;
  });
  protected readonly outlineLabel = computed(() => {
    const block = this.block();
    return block ? `<${block.name} /> ${fileName(block.files[0])}` : undefined;
  });

  /** Another block starts from its first file */
  protected readonly tab = linkedSignal({ source: this.inspect.current, computation: () => 0 });
  protected readonly file = computed(() => this.block()?.files[this.tab()] ?? '');

  private readonly download = resource({
    params: () => (this.inspect.on() && this.file()) || undefined,
    loader: ({ params }) => loadSource(params),
  });
  /** The previous file stays on screen until the next one is here */
  private readonly source = linkedSignal<string | undefined, string>({
    source: () => this.download.value(),
    computation: (text, previous) => text ?? previous?.value ?? '',
  });
  protected readonly lineCount = computed(() => this.source().split('\n').length);
  protected readonly html = computed(() =>
    this.highlighter.highlight(this.source(), langOf(this.file())),
  );
  protected readonly langLabel = computed(() => langLabel[langOf(this.file())]);

  constructor() {
    inBrowser(() => this.listen());

    // while it is on: crosshair, hint, and an outline that follows the block,
    // since blocks move on their own too (scroll reveal, tilt)
    effect((onCleanup) => {
      if (!this.inspect.on()) return;
      this.highlighter.load();
      document.body.classList.add('inspecting');
      const hintTimer = setTimeout(() => this.hintOver.set(true), 3500);

      let raf = 0;
      const follow = () => {
        const key = this.inspect.current();
        if (!this.target && key) this.target = document.querySelector(`[data-inspect="${key}"]`);
        this.box.set(this.target?.getBoundingClientRect() ?? null);
        raf = requestAnimationFrame(follow);
      };
      raf = requestAnimationFrame(follow);

      onCleanup(() => {
        document.body.classList.remove('inspecting');
        clearTimeout(hintTimer);
        cancelAnimationFrame(raf);
        this.target = null;
        untracked(() => {
          this.hintOver.set(false);
          this.size.set('normal');
          this.box.set(null);
        });
      });
    });
  }

  protected toggleSize(size: WindowSize) {
    this.size.update((current) => (current === size ? 'normal' : size));
  }

  /** Hover selects a block, a click pins it. */
  private listen() {
    const ide = this.ide().nativeElement;

    const select = (el: HTMLElement) => {
      this.target = el;
      this.inspect.select(el.dataset['inspect']!);
    };

    const onMove = (e: PointerEvent) => {
      if (!this.inspect.on() || this.inspect.pinned() || ide.contains(e.target as Node)) return;
      const el = findBlock(e.target);
      if (el) select(el);
    };

    // clicks are captured so links and buttons inside a block don't fire
    const onClick = (e: MouseEvent) => {
      const t = e.target as Element;
      if (!this.inspect.on() || ide.contains(t) || t.closest('[data-inspect-toggle]')) return;
      const el = findBlock(t);
      if (!el) return this.inspect.pin(false);
      e.preventDefault();
      e.stopPropagation();
      if (this.inspect.pinned() && el === this.target) this.inspect.pin(false);
      else {
        select(el);
        this.inspect.pin(true);
      }
    };

    document.addEventListener('pointermove', onMove);
    document.addEventListener('click', onClick, true);
    return () => {
      document.removeEventListener('pointermove', onMove);
      document.removeEventListener('click', onClick, true);
      this.inspect.toggle(false);
    };
  }
}
