// Libraries
import { Component, input } from '@angular/core';

@Component({
  selector: 'div[appFooterColumn], nav[appFooterColumn]',
  template: `
    <h2 class="title">{{ heading() }}</h2>
    <ng-content />
  `,
  styleUrl: './footer-column.scss',
})
export class FooterColumn {
  readonly heading = input.required<string>();
}
