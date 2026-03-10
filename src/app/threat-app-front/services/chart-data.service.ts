import { Injectable } from '@angular/core';
import { ChartData } from 'chart.js';
import { ByTypeRow } from '../interfaces/attackstats';
import { filter } from 'rxjs';

/**
 * Servicio encargado de transformar datos agregados de ataques (ByTypeRow)
 * en estructuras compatibles con Chart.js.
 *
 * Proporciona métodos para construir la configuración de datos necesaria
 * para distintos tipos de gráficos:
 * - Barras (bar)
 * - Líneas (line)
 * - Doughnut
 *
 * Cada método permite opcionalmente:
 * - Filtrar los datos por tipos de ataque concretos.
 * - Personalizar colores de fondo, bordes y grosor del borde.
 */

@Injectable({
  providedIn: 'root',
})
export class ChartDataService {

  buildBarData(
    rows: ByTypeRow[], 
    types?: string[],
    colors?: [string], 
    borderColor?: [string], 
    borderWidth?: number
  ): ChartData<'bar'> {
    let filtered: ByTypeRow[];
    // Si no se especifica tipo devolvemos todas las filas
    if(types === undefined || types.length === 0 ) filtered = rows;
    // Si se especifican tipos, filtramos solo los que coincidan
    else{
      filtered = rows.filter((row:ByTypeRow) => {
        return types.includes(row.type);
      })
    }
    const palette: [string] = colors ?? [
      'rgb(0, 182, 250, 0.2)',
    ];

    const borderC: [string] = borderColor ?? [
      'rgb(0, 182, 250)',
    ];

    const border: number = borderWidth ?? 1;

    return {
      labels: filtered.map(r => r.type),
      datasets: [{
        label : 'Ataques detectados', 
        data: rows.map(r => r.count),
        backgroundColor: palette,
        borderColor: borderC,
        borderWidth: border
       }]
    };
  }

  buildLineData(
    rows: ByTypeRow[], 
    types?: string[],
    colors?: [string], 
    borderColor?: [string], 
    borderWidth?: number
  ): ChartData<'line'> {
    let filtered: ByTypeRow[];
    // Si no se especifica tipo devolvemos todas las filas
    if(types === undefined || types.length === 0 ) filtered = rows;
    // Si se especifican tipos, filtramos solo los que coincidan
    else{
      filtered = rows.filter((row:ByTypeRow) => {
        return types.includes(row.type);
      })
    }
    const palette: [string] = colors ?? [
      'rgb(0, 182, 250, 0.2)',
    ];

    const borderC: [string] = borderColor ?? [
      'rgb(0, 182, 250)',
    ];

    const border: number = borderWidth ?? 1;

    return {
      labels: filtered.map(r => r.type),
      datasets: [{
        label : 'Ataques detectados', 
        data: rows.map(r => r.count),
        backgroundColor: palette,
        borderColor: borderC,
        borderWidth: border
       }]
    };
  }
  
  buildDoughnoutData(
    rows: ByTypeRow[], 
    types: string, 
    colors?: [string, string], 
    borderColor?: [string, string], 
    borderWidth?: number
  ): ChartData<'doughnut'> {

    const pct = rows
      .filter(r => types.includes(r.type))
      .reduce((sum, r) => sum + r.pctOfAll, 0);

    const safePct = Math.round(Math.min(100, Math.max(0, pct)));
    const rest = 100 - safePct;

    const palette: [string, string] = colors ?? [
      'rgb(255, 92, 168, 0.2)',
      'rgb(0, 182, 250, 0.2)',
    ];

    const borderC: [string, string] = borderColor ?? [
      'rgb(255, 92, 168)',
      'rgb(0, 182, 250)',
    ];

    const border: number = borderWidth ?? 1;

    return {
      labels: [types, 'Total'],
      datasets: [{
        data: [safePct, rest],
        backgroundColor: palette,
        borderColor: borderC,
        borderWidth: border
      }]
      }
  }

}
