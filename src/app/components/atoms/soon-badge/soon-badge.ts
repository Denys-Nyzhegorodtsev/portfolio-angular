// Libraries
import { Component, input } from '@angular/core';

@Component({
  selector: 'sup[appSoonBadge]',
  template: `{{ label() }}`,
  styleUrl: './soon-badge.scss',
})
export class SoonBadge {
  readonly label = input.required<string>();
}
