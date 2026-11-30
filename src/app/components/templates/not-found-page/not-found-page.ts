// Libraries
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-not-found-page',
  imports: [RouterLink],
  template: `
    <h1>404</h1>
    <p>This page could not be found.</p>
    <a routerLink="/">denys.dev</a>
  `,
  styleUrl: './not-found-page.scss',
})
export class NotFoundPage {}
