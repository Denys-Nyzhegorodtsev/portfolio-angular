// Libraries
import { Component, input, output } from '@angular/core';

// Components
import { WindowButton } from '@/components/atoms/window-button/window-button';

/** Window buttons, like macOS: close, minimise, zoom. */
@Component({
  selector: 'app-window-controls',
  imports: [WindowButton],
  template: `
    <button
      appWindowButton
      [action]="'close'"
      [label]="closeLabel()"
      (click)="closed.emit()"
    ></button>
    <button
      appWindowButton
      [action]="'min'"
      [label]="minLabel()"
      (click)="minimized.emit()"
    ></button>
    <button
      appWindowButton
      [action]="'max'"
      [label]="maxLabel()"
      (click)="maximized.emit()"
    ></button>
  `,
  styleUrl: './window-controls.scss',
})
export class WindowControls {
  readonly closeLabel = input.required<string>();
  readonly minLabel = input.required<string>();
  readonly maxLabel = input.required<string>();

  readonly closed = output();
  readonly minimized = output();
  readonly maximized = output();
}
