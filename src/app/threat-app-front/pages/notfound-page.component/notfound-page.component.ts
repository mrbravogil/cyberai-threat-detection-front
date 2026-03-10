import { Component, computed, DestroyRef, inject, OnInit, signal } from '@angular/core';
import { BarChartComponent } from "../../components/bar-chart.component/bar-chart.component";
import { LineChartComponent } from "../../components/line-chart.component/line-chart.component";
import { DoughnutChart } from "../../components/doughnut-chart/doughnut-chart";
import { ModelPredictionService } from '../../services/model-prediction.service';
import { FlowsUploadService } from '../../services/flows-upload.service';
import { PredictionStatsService } from '../../services/prediction-stats.service';
import { ChartDataService } from '../../services/chart-data.service';
import { ModelPrediction } from '../../interfaces/modelprediction';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';


@Component({
  selector: 'app-notfound-page.component',
  imports: [BarChartComponent, LineChartComponent, DoughnutChart],
  templateUrl: './notfound-page.component.html',
})
export class NotfoundPageComponent implements OnInit{
  private api = inject(ModelPredictionService);
  private refresh = inject(FlowsUploadService);
  private predSvc = inject(PredictionStatsService)
  private chartSvc = inject(ChartDataService);
  private destroyRef = inject(DestroyRef);

  loading = signal(true);
  error = signal<string|null>(null);
  predictions = signal<ModelPrediction[]>([]);
  stats = computed(() => this.predSvc.buildAttackStats(this.predictions()));
  byTypeList = computed(() => this.predSvc.byTypeList(this.stats()));

  barAllData = computed(() => this.chartSvc.buildBarData(this.byTypeList())); // todos los tipos de ataque
  barDdosData = computed(() => this.chartSvc.buildBarData(this.byTypeList(), ['DDOS']));
  lineAllData = computed(() => this.chartSvc.buildLineData(this.byTypeList())); // todos los tipos de ataque
  donDosData = computed(() => this.chartSvc.buildDoughnoutData(
    this.byTypeList(), 
    'DOS', 
    [
      'rgb(255, 168, 0, 0.4)',
      'rgb(0, 182, 250, 0.2)',
    ],
    [
      'rgb(255, 168, 0)',
      'rgb(0, 182, 250)',
    ]
  ))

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
        next: (data) => {
          setTimeout(() => {
            this.predictions.set(data ?? []);
            this.loading.set(false);
          }, 900);
        },
        error: () => this.error.set('No se pudieron cargar las predicciones.')
      })
    
  }
}
