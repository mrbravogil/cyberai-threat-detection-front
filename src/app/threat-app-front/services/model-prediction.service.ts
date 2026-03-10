import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ModelPrediction } from '../interfaces/modelprediction';

/**
 * Servicio encargado de mostrar todas las predicciones generadas
 * por el modelo y almacenadas en la base de datos.
 *
 * Devolviendo una entidad de datos enriquecida con la respuesta
 * del modelo y los datos del flujo de tráfico asociado.
 * 
 * La salida está pensada para ser consumida directamente por componentes
 * de visualización (tablas).
 */
@Injectable({
  providedIn: 'root',
})
export class ModelPredictionService {
  private http = inject(HttpClient);

  private readonly baseUrl = 'http://localhost:9010/api/modelpredictions';

  getAll() : Observable<ModelPrediction[]> {
    return this.http.get<ModelPrediction[]>(this.baseUrl);
  }
}



    