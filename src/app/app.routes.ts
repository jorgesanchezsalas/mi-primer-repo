import { Routes } from '@angular/router';

import { Cliente } from './UI/pages/cliente/cliente';
import { HomeComponent } from './UI/pages/home/home.component';
import { AdminOutletComponent } from './UI/admin/admin-outlet/admin-outlet.component';
import { secretariaGuard } from './UI/core/guards/secretaria.guard';
import { adminGuard } from './UI/core/guards/admin-guard';
import { tecnicoGuard } from './UI/core/guards/tecnico.guard';
import { rolesGuard } from './UI/core/guards/roles.guard';
//import { adminGuard } from './UI/core/guards/admin-guard';
//import { tecnicoGuard } from './UI/core/guards/tecnico.guard';

export const routes: Routes = [
    {
        path: '',
        loadComponent: ()=>import('./UI/pages/home/home.component').then(c=>c.HomeComponent)
    },
    {
        path: 'register',
        loadComponent: ()=>import('./UI/pages/register/register.component').then(c=>c.RegisterComponent)
    },
    {
        path: 'clientes',
       loadComponent: ()=>import('./UI/pages/cliente/cliente').then(c=>c.Cliente),
       canActivate:[rolesGuard],
       data: {cargo:'Secretaria'}
    },
    {
        path: 'productos',
       loadComponent: ()=>import('./UI/pages/producto/producto').then(c=>c.Producto),
       canActivate:[rolesGuard],
       data: {cargo:'Secretaria'}       
    },
    {
        path: 'caja',
        loadComponent: ()=>import('./UI/pages/caja-page/caja-page.component').then(c=>c.CajaPageComponent)
    },/*
    {
        path: 'tecnicos',
       loadComponent: ()=>import('./UI/pages/technical/technical.component').then(c=>c.TechnicalComponent),
       canActivate:[rolesGuard],
       data: {cargo:'Tecnico'}
       
    },*/
    {
        path: 'cotizaciones', 
        loadComponent: ()=>import('./UI/pages/quotation/quotation.component').then(c=>c.QuotationComponent),
        canActivate:[rolesGuard],
        data: {cargo:'Secretaria'}
        //data: { rolesPermitidos: ['admin', 'Secretaria'] }
    },
    {
        path: 'trabajos',
       loadComponent: ()=>import('./UI/pages/trabajos-page/trabajos-page.component').then(c=>c.TrabajosPageComponent),
       canActivate:[rolesGuard],
       data: {cargo:'Tecnico'}
    },
    {
        path: 'admin',
        component: AdminOutletComponent,
        loadChildren: ()=>import('./UI/admin/admin-routes').then(r=>r.adminRoutes),
        canActivate:[rolesGuard],
        data: {cargo:'Admin'}
    }
];
