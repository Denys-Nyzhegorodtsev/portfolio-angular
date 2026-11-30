// Libraries
import { Component, input } from '@angular/core';

@Component({
  selector: 'a[appNavLink]',
  template: `{{ label() }}`,
  styleUrl: './nav-link.scss',
})
export class NavLink {
  readonly label = input.required<string>();
}
