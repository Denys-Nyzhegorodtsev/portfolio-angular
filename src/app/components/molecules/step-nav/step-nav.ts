// Libraries
import { Component, input, output } from '@angular/core';

// Components
import { ArrowButton } from '@/components/atoms/arrow-button/arrow-button';

/** ‹ caption › under a preview. */
@Component({
  selector: 'app-step-nav',
  imports: [ArrowButton],
  template: `
    <button
      appArrowButton
      [direction]="'prev'"
      [label]="'Previous'"
      [disabled]="first()"
      (click)="prev.emit()"
    ></button>
    <span class="caption">{{ caption() }}</span>
    <button appArrowButton [direction]="'next'" [label]="'Next'" (click)="next.emit()"></button>
  `,
  styleUrl: './step-nav.scss',
})
export class StepNav {
  readonly caption = input.required<string>();
  readonly first = input(false);

  readonly prev = output();
  readonly next = output();
}
