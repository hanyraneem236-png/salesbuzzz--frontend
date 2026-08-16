import { Routes } from '@angular/router';

import { LoginComponent } from './features/auth/login/login';
import { ProductsComponent } from './features/products/products';


import { Layout } from './shared/components/layout/layout';

import { authGuard } from './core/guards/auth-guard';

export const routes: Routes = [

  
  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full'
  },

  
  {
    path: 'login',
    component: LoginComponent
  },

  
  {
    path: '',
    component: Layout,
    canActivate: [authGuard],

    children: [

      

      {
        path: 'products',
        component: ProductsComponent
      }

    ]
  },

 
  {
    path: '**',
    redirectTo: 'dashboard'
  }

];