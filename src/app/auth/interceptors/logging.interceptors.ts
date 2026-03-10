import { HttpEvent, HttpEventType, HttpHandlerFn, HttpRequest } from "@angular/common/http";
import { Observable, tap } from "rxjs";

/**
 * Interceptor HTTP encargado de registrar en consola información sobre
 * las respuestas recibidas desde el backend.
 *
 * Intercepta las peticiones salientes y, una vez recibida la respuesta
 * del servidor, muestra en consola la URL de la petición junto con el
 * código de estado HTTP devuelto.
 */
export function loggingInterceptor (
    req: HttpRequest<unknown>,
    next: HttpHandlerFn): Observable<HttpEvent<unknown>> {
        return next(req).pipe(tap(event => {
            if(event.type === HttpEventType.Response)
                console.log(req.url, 'respuesta con status ', event.status);
        }));
}