import { Routes } from "@angular/router";
import { rolesGuard } from "../core/guards/roles.guard";

export const adminRoutes: Routes = [
    {
        path:'entregados',
        loadComponent: ()=>import('./admin-entregados/admin-entregados.component').then(c=>c.AdminEntregadosComponent),
        canActivate:[rolesGuard],
        data: {cargo:'Admin'}
    },
    {
        path:'usuarios',
        loadComponent: ()=>import('./admin-usuarios/admin-usuarios.component').then(c=>c.AdminUsuariosComponent),
        canActivate:[rolesGuard],
        data: {cargo:'Admin'}
    }
]