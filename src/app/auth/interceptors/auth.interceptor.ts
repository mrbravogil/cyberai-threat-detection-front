import { HttpInterceptorFn } from "@angular/common/http";
import { inject } from "@angular/core";
import { AuthService } from "../services/auth.service";

/**
 * Interceptor HTTP encargado de adjuntar automáticamente el token de
 * autenticación (Bearer token) a las peticiones salientes hacia la API.
 *
 * Para cada request:
 * - Obtiene el token actual desde AuthService.
 * - Si existe un token, añade el header `Authorization: Bearer <token>`.
 *
 * Las peticiones relacionadas con autenticación (`auth/login` y `auth/refresh`)
 * quedan excluidas para evitar enviar credenciales innecesarias o provocar
 * bucles en el proceso de autenticación.
 *
 * Si no existe token, la petición se envía sin modificar.
 */
export const authInterceptor: HttpInterceptorFn = (req, next) => {
    const auth = inject(AuthService);
    const token = auth.token();

    if (req.url.includes('auth/login') || req.url.includes('auth/refresh'))
        return next(req);

    if(!token) return next(req);
    
    return next(
        req.clone({
            setHeaders:{Authorization: `Bearer ${token}`},
        })
    )
}