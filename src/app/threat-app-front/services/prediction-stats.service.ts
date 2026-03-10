import { computed, Injectable } from '@angular/core';
import { ModelPrediction } from '../interfaces/modelprediction';
import { AttackStats, ByTypeRow, TypeBreakdown } from '../interfaces/attackstats';

/**
 * Servicio encargado de calcular y preparar estadísticas a partir de las
 * predicciones generadas por el modelo.
 *
 * A partir de una colección de predicciones, este servicio:
 * - Calcula el número total de predicciones y ataques detectados.
 * - Obtiene el porcentaje global de ataques.
 * - Agrupa los ataques por tipo y calcula sus métricas relativas
 *   (porcentaje respecto a ataques totales y respecto al total de predicciones).
 *
 * Además, proporciona utilidades para:
 * - Transformar el desglose por tipo en una lista ordenada para su uso en UI.
 * - Filtrar resultados por tipos de ataque concretos.
 *
 * La salida está pensada para ser consumida directamente por componentes
 * de visualización (tablas, gráficos, dashboards, etc.).
 */
@Injectable({
  providedIn: 'root',
})
export class PredictionStatsService {
  
  buildAttackStats(preds: ModelPrediction[]): AttackStats {
    const totalPredictions = preds?.length ?? 0;

    const counts: Record<string, number> = {};
    let totalAttacks = 0;
  
    for (const p of preds) {
      if (!p?.attack) continue;

      totalAttacks++;
  
      const type = p.typeAttack;

      if (!counts[type]) {
        counts[type] = 1;
      } else {
        counts[type]++;
      }
    }
  
    const attackRate =
      totalPredictions === 0 ? 0 : (totalAttacks / totalPredictions) * 100;

    const byType: Record<string, TypeBreakdown> = {};
    for (const [type, count] of Object.entries(counts)) {
      byType[type] = {
        count,
        pctOfAttacks: totalAttacks === 0 ? 0 : (count / totalAttacks) * 100,
        pctOfAll: totalPredictions === 0 ? 0 : (count / totalPredictions) * 100,
      };
    }

    return { totalPredictions, totalAttacks, attackRate, byType };
  }


  byTypeList = (s: AttackStats | null): ByTypeRow[] => {
    if (!s) return [];

    const entries = Object.entries(s.byType) as Array<[string, TypeBreakdown]>;
    return entries
      .map(([type, v]): ByTypeRow => ({type, ...v}))
      .sort((a, b) => b.count - a.count)
  }

  rowsFor(rows: ByTypeRow[], types?: string[]): ByTypeRow[]{
    if(!types || types.length === 0) return rows;
    const set = new Set(types);
    return rows.filter(r => set.has(r.type));
  }
}
