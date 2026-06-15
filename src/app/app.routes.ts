import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: 'login',
    loadComponent: () => import('./pages/login/login.component')
      .then(m => m.LoginComponent) },
  { path: 'inicio',
    loadComponent: () => import('./pages/inicio/inicio.component')
      .then(m => m.InicioComponent) },
  { path: 'movimientos',
    loadComponent: () => import('./pages/movimientos/movimientos.component')
      .then(m => m.MovimientosComponent) },
  { path: 'analisis',
    loadComponent: () => import('./pages/analisis/analisis.component')
      .then(m => m.AnalisisComponent) },
  { path: 'metas',
    loadComponent: () => import('./pages/metas/metas.component')
      .then(m => m.MetasComponent) },
  { path: 'perfil',
    loadComponent: () => import('./pages/perfil/perfil.component')
      .then(m => m.PerfilComponent) },
];