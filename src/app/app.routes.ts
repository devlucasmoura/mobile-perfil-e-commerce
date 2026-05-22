import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'tabs',
    loadComponent: () => import('./tabs/tabs.page').then((m) => m.TabsPage),
    children: [
      {
        path: 'home',
        loadComponent: () => import('./home/home.page').then((m) => m.HomePage),
      },
      {
        path: 'produto-item',
        loadComponent: () => import('./produto-item/produto-item.page').then((m) => m.ProdutoItemPage),
      },
      {
        path: 'lista-produtos',
        loadComponent: () => import('./lista-produtos/lista-produtos.page').then((m) => m.ListaProdutosPage),
      },
      {
        path: '',
        redirectTo: 'home',
        pathMatch: 'full',
      },
    ],
  },
  {
    path: '',
    redirectTo: 'tabs',
    pathMatch: 'full',
  },
];
