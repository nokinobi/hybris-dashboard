import { Routes } from '@angular/router';
import { ProductTab } from './components/dashboard/products/product-tab/product-tab';

export const routes: Routes = [
  { path: 'dashboard/products', component: ProductTab },
  { path: '**', redirectTo: '' }
];
