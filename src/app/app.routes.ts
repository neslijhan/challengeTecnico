import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./core/layout/shell/shell.component').then(m => m.ShellComponent),
    children: [
      {
        path: '',
        pathMatch: 'full',
        redirectTo: 'productos',
      },
      {
        path: 'productos',
        loadComponent: () =>
          import('./features/catalog/pages/product-list-page/product-list-page.component').then(
            m => m.ProductListPageComponent,
          ),
      },
      {
        path: 'producto/:slug',
        loadComponent: () =>
          import(
            './features/product-detail/pages/product-detail-page/product-detail-page.component'
          ).then(m => m.ProductDetailPageComponent),
      },
    ],
  },
  {
    path: '**',
    redirectTo: 'productos',
  },
];
