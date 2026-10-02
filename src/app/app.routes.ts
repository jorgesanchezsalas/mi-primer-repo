import { Routes } from '@angular/router';
import { AdminOutletComponent } from './UI/admin/admin-outlet/admin-outlet.component';
import { rolesGuard } from './UI/core/guards/roles.guard';
import { authGuard } from './UI/core/guards/auth.guard';
import { publicGuard } from './UI/core/guards/public.guard';

export const routes: Routes = [
  {
    path: '',
    title: 'Panel Principal - TuCell',
    loadComponent: () =>
      import('./UI/layout/dashboard/dashboard.component').then(
        (c) => c.DashboardComponent,
      ),
    canActivate: [authGuard],
    data: { cargosPermitidos: ['Secretaria', 'Admin', 'Tecnico'] },
    //Rutas hijas donde tendran acceso a su respectiva vista de acuerdo a su cargo
    children: [
      {
        path: '',
        title: 'Inicio - TuCell',
        loadComponent: () =>
          import('./UI/pages/home/home.component').then((c) => c.HomeComponent),
      },
      {
        path: 'clientes',
        title: 'Clientes - TuCell',
        loadComponent: () =>
          import('./UI/pages/cliente/cliente').then((c) => c.Cliente),
        canActivate: [rolesGuard],
        data: { cargo: 'Secretaria' },
      },
      {
        path: 'productos',
        title: 'Productos - TuCell',
        loadComponent: () =>
          import('./UI/pages/producto/producto').then((c) => c.Producto),
        canActivate: [rolesGuard],
        data: { cargo: 'Secretaria' },
      },
      {
        path: 'caja',
        title: 'Caja - TuCell',
        loadComponent: () =>
          import('./UI/pages/caja-page/caja-page.component').then(
            (c) => c.CajaPageComponent,
          ),
      },
      {
        path: 'cotizaciones',
        title: 'Cotizaciones - TuCell',
        loadComponent: () =>
          import('./UI/pages/quotation/quotation.component').then(
            (c) => c.QuotationComponent,
          ),
        canActivate: [rolesGuard],
        data: { cargo: 'Secretaria' },
      },
      {
        path: 'trabajos',
        title: 'Trabajos - TuCell',
        loadComponent: () =>
          import('./UI/pages/trabajos-page/trabajos-page.component').then(
            (c) => c.TrabajosPageComponent,
          ),
        canActivate: [rolesGuard],
        data: { cargo: 'Tecnico' },
      },
      {
        path: 'admin',
        title: 'Administración - TuCell',
        component: AdminOutletComponent,
        loadChildren: () =>
          import('./UI/admin/admin-routes').then((r) => r.adminRoutes),
        canActivate: [rolesGuard],
        data: { cargo: 'Admin' },
      },
      
    ],
  },
  {
    path: 'login',
    title: 'Iniciar Sesión - TuCell',
    loadComponent: () =>
      import('./UI/pages/login/login.component').then((c) => c.LoginComponent),
    canActivate: [publicGuard],
  },
  {
    path: '**',
    redirectTo: 'login',
    pathMatch: 'full',
  },
];
