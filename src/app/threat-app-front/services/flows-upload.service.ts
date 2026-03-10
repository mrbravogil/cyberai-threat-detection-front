import { inject, Injectable } from '@angular/core';
import { ModelPrediction } from '../interfaces/modelprediction';
import { HttpClient, HttpEvent, HttpEventType, HttpRequest } from '@angular/common/http';
import { filter, map, Observable, Subject } from 'rxjs';

/**
 * Servicio responsable de gestionar la subida de archivos CSV de flujos de red
 * al backend (API REST en Spring Boot).
 *
 * El servicio envía el archivo proporcionado por el usuario al endpoint de
 * predicción, donde el backend procesa el CSV y devuelve las predicciones
 * generadas por el modelo.
 *
 * Además, expone un mecanismo de notificación (refresh$) que permite a otros
 * componentes reaccionar cuando se completa una subida y refrescar los datos
 * almacenados en la base de datos o mostrados en la interfaz (tablas, métricas, etc.).
 */
@Injectable({
  providedIn: 'root',
})

/**
 * Realiza la subida del archivo CSV utilizando multipart/form-data.
 * El backend espera recibir el archivo en el parámetro `file`
 * mediante la anotación @RequestPart("file").
 */
export class FlowsUploadService {
	private http = inject(HttpClient);
	private readonly baseUrl = 'http://localhost:9010';
	private readonly endpoint = `${this.baseUrl}/api/flows/predict-file`;

	uploadCsv(file: File): Observable<ModelPrediction[]> {
		const form = new FormData();
		form.append('file', file, file.name);

		return this.http.post<ModelPrediction[]>(this.endpoint, form);
	}

	private _refresh$ = new Subject<void>();
	refresh$ = this._refresh$.asObservable();

	trigger() {
		this._refresh$.next();
	}

}
