// Components
import { SitePage } from '@/components/templates/site-page/site-page';

// Types
import type { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', pathMatch: 'full', component: SitePage, data: { locale: 'en' } },
  { path: 'ua', component: SitePage, data: { locale: 'ua' } },
  {
    path: '**',
    title: '404',
    loadComponent: () =>
      import('@/components/templates/not-found-page/not-found-page').then((m) => m.NotFoundPage),
  },
];
