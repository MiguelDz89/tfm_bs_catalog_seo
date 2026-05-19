import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./features/home/home.page').then((m) => m.HomePage),
  },
  {
    path: 'productos/:slug',
    loadComponent: () =>
      import('./features/product-detail/product-detail.page').then((m) => m.ProductDetailPage),
  },
  {
    path: 'categoria/:slug',
    loadComponent: () => import('./features/category/category.page').then((m) => m.CategoryPage),
  },
  {
    path: '**',
    redirectTo: '',
  },
];
