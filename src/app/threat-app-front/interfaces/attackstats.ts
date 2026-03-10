

export interface TypeBreakdown {
  count: number;
  pctOfAttacks: number;
  pctOfAll: number;
}

export interface AttackStats {
  totalPredictions: number;
  totalAttacks: number;
  attackRate: number; 
  byType: Record<string, TypeBreakdown>;
}

export type ByTypeRow = {type: string} & TypeBreakdown;