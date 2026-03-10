import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-stats',
  imports: [],
  templateUrl: './stats.component.html',
})
export class StatsComponent {
  @Input({ required: true }) totalPredictions!: number;
  @Input({ required: true }) totalAttacks!: number;
  @Input({ required: true }) attackRate!: number;

  @Input({ required: true }) byType!: Array<{
    type: string;
    count: number;
    pctOfAttacks: number;
    pctOfAll: number;
  }>;
}
