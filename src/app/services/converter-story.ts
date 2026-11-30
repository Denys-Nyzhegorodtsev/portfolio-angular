// Libraries
import { Injectable, signal } from '@angular/core';
import { prefersReducedMotion } from '@/lib/motion';
import { createTyper } from '@/lib/type-to';

// Content
import { FILES, RAW_SVG, STEPS, usageCode } from '@/content/snippets';

export type Tab = (typeof FILES)[number]['id'];

export interface StoryState {
  tab: Tab;
  stepIndex: number;
  /** The code on screen, with CARET where the cursor is */
  code: string;
}

/** Where the loop starts: from scratch, after the raw SVG, or after step `n`. */
type From = 'start' | 'svg' | number;

/**
 * Tells the SVGForce story on a loop:
 * the raw SVG → the icon as a component → its props changing step by step.
 * The code "types" each change and the preview follows when it's done.
 * Hover pauses the loop; clicking a tab or an arrow takes manual control,
 * and the loop picks up from there once the pointer (or focus) leaves.
 *
 * Every ConverterDemo provides its own.
 */
@Injectable()
export class ConverterStory {
  private readonly _state = signal<StoryState>({
    tab: 'tsx',
    stepIndex: 0,
    code: usageCode(STEPS[0].props),
  });
  readonly state = this._state.asReadonly();

  private readonly type = createTyper(this.state().code, (code) => this.set({ code }));

  /** Id of the running loop. Bumping it makes any older loop quit. */
  private run = 0;
  /** The visitor clicked a tab or an arrow, so the loop waits for them to leave. */
  private manual = false;
  private paused = false;

  /** Starts the loop; returns a function that stops it. */
  start() {
    const id = ++this.run;
    const timer = prefersReducedMotion() ? undefined : setTimeout(() => this.loop(id), 1500);
    return () => {
      clearTimeout(timer);
      this.run++;
      this.manual = false;
    };
  }

  pause() {
    this.paused = true;
  }

  /** After a manual pause, carries on from what the visitor left on screen. */
  async leave() {
    this.paused = false;
    if (!this.manual || prefersReducedMotion()) return;
    this.manual = false;
    const id = ++this.run;
    const { tab, stepIndex } = this.state();
    const from: From = tab === 'svg' ? 'svg' : stepIndex;
    if (await this.wait(1500, id)) this.loop(id, from);
  }

  pickTab(tab: Tab) {
    this.takeOver();
    if (tab === 'svg') this.showSvg(false);
    else this.showStep(this.state().stepIndex, { fresh: true });
  }

  go(dir: 1 | -1) {
    this.takeOver();
    const { tab, stepIndex } = this.state();
    if (tab === 'svg') this.showStep(0, { fresh: true });
    else this.showStep((stepIndex + dir + STEPS.length) % STEPS.length);
  }

  private set(patch: Partial<StoryState>) {
    this._state.update((state) => ({ ...state, ...patch }));
  }

  /** Any click on the demo hands control to the visitor. */
  private takeOver() {
    this.run++;
    this.manual = true;
  }

  /** Waits `ms` of visible, un-hovered time. Resolves false if loop `id` was stopped. */
  private wait(ms: number, id: number) {
    return new Promise<boolean>((resolve) => {
      let left = ms;
      const tick = () => {
        if (id !== this.run) return resolve(false);
        if (!this.paused && !document.hidden) left -= 100;
        if (left <= 0) resolve(true);
        else setTimeout(tick, 100);
      };
      setTimeout(tick, 100);
    });
  }

  private async showSvg(animate = true) {
    this.set({ tab: 'svg', stepIndex: 0 });
    await this.type('', { instant: true });
    await this.type(RAW_SVG, { cps: 900, instant: !animate });
  }

  private async showStep(i: number, { fresh = false } = {}) {
    if (fresh || this.state().tab !== 'tsx') {
      this.set({ tab: 'tsx' });
      await this.type('', { instant: true });
    }
    const typed = await this.type(usageCode(STEPS[i].props), { cps: fresh ? 160 : 45 });
    // the preview changes once the code is written (not if typing was cut short)
    if (typed) this.set({ stepIndex: i });
  }

  private async loop(id: number, from: From = 'start') {
    let shown = from;
    while (id === this.run) {
      if (shown === 'start') {
        await this.showSvg();
        if (!(await this.wait(3500, id))) return;
        shown = 'svg';
      }
      if (shown === 'svg') {
        await this.showStep(0, { fresh: true });
        if (!(await this.wait(2500, id))) return;
        shown = 0;
      }
      for (let i = shown + 1; i < STEPS.length; i++) {
        if (id !== this.run) return;
        await this.showStep(i);
        if (!(await this.wait(i === STEPS.length - 1 ? 5000 : 2600, id))) return;
      }
      shown = 'start';
    }
  }
}
