// Libraries
import { inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router } from '@angular/router';
import { filter, map } from 'rxjs';

/** The path of the current URL, without the query and the section, e.g. "/ua". */
export function currentPath() {
  const router = inject(Router);
  const path = () => router.url.split(/[?#]/)[0];

  return toSignal(
    router.events.pipe(
      filter((e) => e instanceof NavigationEnd),
      map(path),
    ),
    { initialValue: path() },
  );
}
