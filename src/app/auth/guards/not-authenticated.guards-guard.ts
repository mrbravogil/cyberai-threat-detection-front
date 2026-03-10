import { inject } from '@angular/core';
import { CanMatchFn, Route, Router, UrlSegment } from '@angular/router';
import { AuthService } from '../services/auth.service';
import { firstValueFrom } from 'rxjs';

/**
 * Guard que controla el acceso a rutas destinadas a usuarios no autenticados.
 *
 * Comprueba el estado de autenticación del usuario antes de resolver la
 * navegación:
 * - Si el usuario ya tiene una sesión válida, redirige a `/app` e impide
 *   el acceso al Login.
 * - Si el usuario no está autenticado, permite continuar con la navegación.
 */
export const notAuthenticatedGuard: CanMatchFn = async (
  route: Route,
  segments: UrlSegment[]
) => {

  const authService = inject(AuthService);

  const router = inject(Router);

  const isAuthenticated = await firstValueFrom(authService.checkStatus());

  if (isAuthenticated){
    router.navigateByUrl('/app');
    return false;
  }
  return true;
};
