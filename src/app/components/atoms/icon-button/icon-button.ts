// Libraries
import { Component } from '@angular/core';

/** A square button of the top bar, or a link. */
@Component({
  selector: 'button[appIconButton], a[appIconButton]',
  template: `<ng-content />`,
  styleUrl: './icon-button.scss',
})
export class IconButton {}
