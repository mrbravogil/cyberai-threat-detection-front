import { Component, computed, DestroyRef, inject, OnInit, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { DoughnutChart } from "../../components/doughnut-chart/doughnut-chart";
import { StatsComponent } from '../../components/stats.component/stats.component';
import { ModelPrediction } from '../../interfaces/modelprediction';
import { ChartDataService } from '../../services/chart-data.service';
import { FlowsUploadService } from '../../services/flows-upload.service';
import { ModelPredictionService } from '../../services/model-prediction.service';
import { PredictionStatsService } from '../../services/prediction-stats.service';
import { ColumnDef, DataTableComponent } from '../../components/data-table.component/data-table.component';

@Component({
  selector: 'app-threats-page.component',
  imports: [StatsComponent, DoughnutChart, DataTableComponent],
  templateUrl: './threats-page.component.html',
  
})
export class ThreatsPageComponent implements OnInit{
  private api = inject(ModelPredictionService);
  private refresh = inject(FlowsUploadService);
  private predSvc = inject(PredictionStatsService)
  private chartSvc = inject(ChartDataService);
  private destroyRef = inject(DestroyRef);

  loading = signal(true);
  error = signal<string | null>(null)
  predictions = signal<ModelPrediction[]>([]);
  stats = computed(() => this.predSvc.buildAttackStats(this.predictions()));
  byTypeList = computed(() => this.predSvc.byTypeList(this.stats()));

  columns: ColumnDef<ModelPrediction>[] = [
    {header: 'Flow ID', cell: (r:ModelPrediction) => r.flowId},
    {header: 'Timestamp', cell: (r:ModelPrediction) => r.flowTimestamp},
    {header: 'Src Ip', cell: (r:ModelPrediction) => r.srcIp},
    {header: 'Dst Ip', cell: (r:ModelPrediction) => r.dstIp},
    {header: 'Protocol', cell: (r:ModelPrediction) => r.protocol},
    {header: 'Type of Attack', cell: (r:ModelPrediction) => r.typeAttack},
    {header: 'Precision', cell: (r:ModelPrediction) => r.precision.toFixed(2)},
  ]

  donPortsData = computed(() => this.chartSvc.buildDoughnoutData(this.byTypeList(), 'PORTSCAN', [
    'rgb(255, 92, 168, 0.4)',
    'rgb(0, 182, 250, 0.2)',
  ], [
    'rgb(255, 92, 168)',
    'rgb(0, 182, 250)',
  ]))
  donDosData = computed(() => this.chartSvc.buildDoughnoutData(this.byTypeList(), 'DOS', [
    'rgb(255, 168, 0, 0.4)',
    'rgb(0, 182, 250, 0.2)',
  ], [
    'rgb(255, 168, 0)',
    'rgb(0, 182, 250)',
  ]))

  ngOnInit(): void {
    this.load();
    this.refresh.refresh$
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(() => this.load())
  }

  load(): void {
    this.loading.set(true);
    this.error.set(null);

    this.api.getAll()
      .subscribe({
        next: data => {
          setTimeout(() => {
            this.predictions.set(data ?? []);
            this.loading.set(false);
          }, 900);
        },
        error: () => this.error.set('No se pudieron cargar las predicciones.')
      })
  }

  // onSearchChange(term: string) {
  //   this.searchTerm.set(term);
  // }

}
