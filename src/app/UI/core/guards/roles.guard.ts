import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { map, take } from 'rxjs';

export const rolesGuard: CanActivateFn = (route, state) => {
  const authService = inject(AuthService)
  const router = inject(Router)

  return authService.usuario.pipe(
    take(1),
    map(user => {
      if(!user) return router.parseUrl('')
      const cargoRequerido = route.data['cargo']

      if(cargoRequerido && user.cargo !== cargoRequerido && user.cargo !== 'Admin'){
        return router.parseUrl('')
      }

      return true
    })
  )
};
