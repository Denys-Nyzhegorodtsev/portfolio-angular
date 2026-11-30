// Libraries
import { Component, inject } from '@angular/core';
import { NavigationEnd, NavigationStart, Router, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  template: `<router-outlet />`,
})
export class App {
  constructor() {
    this.startNewPagesFromTheTop(inject(Router));
  }

  /**
   * A click that opens the other language starts from the top, like any new
   * page. Back, forward and reload keep the browser's own scroll position.
   */
  private startNewPagesFromTheTop(router: Router) {
    const pathOf = (url: string) => url.split(/[?#]/)[0];
    let path: string | null = null;
    let byClick = false;

    router.events.subscribe((e) => {
      if (e instanceof NavigationStart) byClick = e.navigationTrigger === 'imperative';
      if (!(e instanceof NavigationEnd)) return;
      const next = pathOf(e.urlAfterRedirects);
      if (path !== null && path !== next && byClick) scrollTo({ top: 0, behavior: 'instant' });
      path = next;
    });
  }
}
