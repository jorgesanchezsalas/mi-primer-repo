import { Routes } from '@angular/router';

import { Cliente } from './UI/pages/cliente/cliente';
import { HomeComponent } from './UI/pages/home/home.component';

export const routes: Routes = [
    {
        path: '',
        component: HomeComponent
    },
    {
        path: 'clientes',
       loadComponent: ()=>import('./UI/pages/cliente/cliente').then(c=>c.Cliente)
    },
    {
        path: 'productos',
       loadComponent: ()=>import('./UI/pages/producto/producto').then(c=>c.Producto)
    },
    {
        path: 'recepciones', 
        loadComponent: ()=>import('./UI/pages/recepcion/recepcion').then(c=>c.Recepcion)
    },
    {
        path: 'recepciones-vista',
       loadComponent: ()=>import('./UI/pages/recepcion-vista/recepcion-vista').then(c=>c.RecepcionVista)
    },
];
