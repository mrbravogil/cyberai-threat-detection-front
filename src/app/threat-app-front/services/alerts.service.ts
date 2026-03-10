import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable, Subject, tap } from 'rxjs';
import { AlertResponse} from '../interfaces/alerts';

/**
 * Servicio encargado de crear y mostrar las alertas generadas
 * por el usuario desde el frontend.
 *
 * El servicio envía la alerta generada por el usuario al endpoint de
 * alertas. Además, expone un mecanismo de notificación (change$) que 
 * permite a otros componentes reaccionar cuando se completa una subida 
 * y refrescar los datos almacenados en la base de datos o mostrados en 
 * la interfaz (tablas).
 */
@Injectable({
  providedIn: 'root',
})
export class AlertsService {
  private http = inject(HttpClient);

  private readonly baseUrl = 'http://localhost:9010/api/alerts'
  private _changed$ = new Subject<void>();
  changed$ = this._changed$.asObservable();

  getAll() : Observable<AlertResponse[]> {
    return this.http.get<AlertResponse[]>(this.baseUrl);
  }

  createAlert(name: string, details: string) : Observable<AlertResponse> {
    return this.http.post<AlertResponse>(this.baseUrl, { name, details}).pipe(
      tap(() => this._changed$.next())
    );
  }

}
