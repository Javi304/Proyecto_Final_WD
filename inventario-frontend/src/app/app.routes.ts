import { Routes } from '@angular/router';
import { CategoriasList } from './pages/categorias-list/categorias-list';
import { ProductosList } from './pages/productos-list/productos-list';
import { MovimientosList } from './pages/movimientos-list/movimientos-list';
import { Dashboard } from './pages/dashboard/dashboard';

export const routes: Routes = [
  { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
  { path: 'dashboard', component: Dashboard },
  { path: 'categorias', component: CategoriasList },
  { path: 'productos', component: ProductosList },
  { path: 'movimientos', component: MovimientosList }
];
