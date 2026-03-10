import { HttpClient } from '@angular/common/http';
import { computed, inject, Injectable, signal } from '@angular/core';
import { catchError, map, Observable, of, switchMap } from 'rxjs';
import { TokenResponse } from '../interfaces/token-response.interface';
import { User } from '../interfaces/user.interface.js';

/**
 * Servicio responsable de gestionar la autenticación y la sesión del usuario
 * dentro de la aplicación.
 *
 * Se encarga del proceso de login, la validación del estado de autenticación,
 * la obtención de los datos del usuario autenticado y la gestión de tokens
 * de acceso y refresco.
 *
 * Además, determina si el usuario puede acceder a funcionalidades protegidas
 * de la aplicación, como la subida de archivos CSV, la generación y consulta
 * de predicciones o la creación de alertas.
 *
 * El servicio también permite restaurar la sesión al recargar la aplicación,
 * renovar el token cuando sea necesario y revocar la autenticación eliminando
 * las credenciales almacenadas al cerrar sesión.
 */
type AuthStatus = 'checking' | 'authenticated' | 'not-authenticated';

const baseUrl = 'http://localhost:9010/api/auth';

@Injectable({ providedIn: 'root'})
export class AuthService {

  getAuthToken() {
    throw new Error("Metodo no implementado.");
  }

  private _authStatus = signal<AuthStatus>('checking');
  private _user = signal<User|null>(null);
  private _token = signal<string|null>(localStorage.getItem('accessToken'));
  private _refreshToken = signal<string|null>(localStorage.getItem('refreshToken'));

  private http = inject(HttpClient);

  authStatus = computed<AuthStatus> (() => {
    if (this._authStatus() === 'checking')
      return 'checking';
    return this._token() ? 'authenticated' : 'not-authenticated';
  });

  user = computed(() => this._user());
  logUser = computed(() => this._user()?.username ?? null);
  token = computed(() => this._token());
  refreshToken = computed(() => this._refreshToken());
  
  login(email:string, password:string):Observable<boolean> {
    return this.http.post<TokenResponse>(`${baseUrl}/login`, {
      email: email,
      password: password
    }).pipe(
      map(resp => this.handleTokenSuccess(resp)),
      catchError((error:any) => this.handleAuthError(error))
    )
  }

  loggedUser() : Observable<boolean> {
    return this.http.get<User>(`${baseUrl}/user`)
      .pipe(
        map((resp) => {
          this._user.set(
            {username: resp.username} as any);
          this._authStatus.set('authenticated');
          return true;
        }),
        catchError(() => of(false))
      );
  }

  checkStatus():Observable<boolean>{
    const token = localStorage.getItem('accessToken');
    if(!token) {
      this.logout();
      return of(false);
    }
    this._token.set(token);
    this._authStatus.set('checking');

    return this.loggedUser()
      .pipe(
        catchError(() => {
          return this.refresh().pipe(
            switchMap((ok) => ok ? this.loggedUser(): of(false)),
            catchError(() => of(false))
          );
        }),
        map((ok) => {
          if (!ok) this.logout();
          return ok;
        })
    );
  }

  refresh(): Observable<boolean> {
    const refreshToken = this._refreshToken();
    if (!refreshToken) {
      this.logout();
      return of(false);
    }
    return this.http.post<TokenResponse>(`${baseUrl}/refresh`, {
        refreshToken
      }).pipe(
        map(resp => this.handleTokenSuccess(resp)),
        catchError(err => this.handleAuthError(err))
      );
  }
  
  logout(): void {
    this._user.set(null);
    this._token.set(null);
    this._refreshToken.set(null);
    this._authStatus.set('not-authenticated');

    localStorage.removeItem('accessToken');
    localStorage.removeItem('refreshToken');
  }

  private handleTokenSuccess(resp:TokenResponse) {
    this._token.set(resp.accessToken);
    this._refreshToken.set(resp.refreshToken);
    this._authStatus.set('authenticated');

    localStorage.setItem('accessToken', resp.accessToken);
    localStorage.setItem('refreshToken', resp.refreshToken);

    return true;
  }

  private handleAuthError(error:any): Observable<boolean>{
    this.logout();
    return of(false);
  }
  
}
