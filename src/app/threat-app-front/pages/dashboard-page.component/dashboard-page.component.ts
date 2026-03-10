import { Component, computed, DestroyRef, inject, OnInit, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { AlertCardComponent } from "../../components/alert-card.component/alert-card.component";
import { BarChartComponent } from "../../components/bar-chart.component/bar-chart.component";
import { DoughnutChart } from "../../components/doughnut-chart/doughnut-chart";
import { LineChartComponent } from "../../components/line-chart.component/line-chart.component";
import { ModelPrediction } from '../../interfaces/modelprediction';
import { ChartDataService } from '../../services/chart-data.service';
import { FlowsUploadService } from '../../services/flows-upload.service';
import { ModelPredictionService } from '../../services/model-prediction.service';
import { PredictionStatsService } from '../../services/prediction-stats.service';
import { ColumnDef, DataTableComponent } from "../../components/data-table.component/data-table.component";
import { AlertsService } from '../../services/alerts.service';
import { AlertResponse } from '../../interfaces/alerts';
import { JsonPipe } from '@angular/common';


@Component({
  selector: 'app-dashboard-page.component',
  imports: [
    DataTableComponent,
    LineChartComponent,
    DoughnutChart,
    BarChartComponent,
    AlertCardComponent
],
  templateUrl: './dashboard-page.component.html',

})
export class DashboardPageComponent implements OnInit{

  private api = inject(ModelPredictionService);
  private alertSvc = inject(AlertsService);
  private refresh = inject(FlowsUploadService);
  private predSvc = inject(PredictionStatsService)
  private chartSvc = inject(ChartDataService);
  private destroyRef = inject(DestroyRef);

  loadingPred = signal(true);
  loadingAlerts = signal(true);
  error = signal<string|null>(null);
  errorMsg = signal<string|null>(null);
  predictions = signal<ModelPrediction[]>([]);
  stats = computed(() => this.predSvc.buildAttackStats(this.predictions()));
  byTypeList = computed(() => this.predSvc.byTypeList(this.stats()));
  alerts= signal <AlertResponse[]>([]);

  columns: ColumnDef<AlertResponse>[] = [
    // {header: 'Flow ID', cell: (r:Alerts) => r.flowId},
    {header: 'Title', cell: (r:AlertResponse) => r.name},
    {header: 'Description', cell: (r:AlertResponse) => r.details},
  ];

  barAllData = computed(() => this.chartSvc.buildBarData(this.byTypeList())); // todos los tipos de ataque
  barDosData = computed(() => this.chartSvc.buildBarData(this.byTypeList(), ['DOS'], 
  ['rgb(255, 168, 0, 0.4)'], 
  ['rgb(255, 168, 0)']));
  barPortDdosData = computed(() => this.chartSvc.buildBarData(this.byTypeList(), ['PORTSCAN','DDOS'], 
  ['rgb(144, 173, 254, 0.2)'], 
  ['rgb(144, 173, 254)']));

  lineAllData = computed(() => this.chartSvc.buildLineData(this.byTypeList())); // todos los tipos de ataque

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
    this.loadPreds();
    this.loadAlerts();
    this.refresh.refresh$
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(() => this.loadPreds());
    this.alertSvc.changed$
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(() => this.loadAlerts());
  }

  loadPreds(): void {
    this.loadingPred.set(true);
    this.error.set(null);

    this.api.getAll()
      .subscribe({
        next: (data) => {
          setTimeout(() => {
            this.predictions.set(data ?? []);
            this.loadingPred.set(false);
          }, 900);
        },
        error: () => this.error.set('No se pudieron cargar las predicciones.')
      })  
  }

  loadAlerts(): void {
    this.loadingAlerts.set(true);
      this.errorMsg.set(null);
      this.alertSvc.getAll()
      .subscribe({
        next: (data) => {
          setTimeout(() => {
            this.alerts.set(data ?? []);
            this.loadingAlerts.set(false);
          }, 600);
        },
        error: () => this.errorMsg.set('No se pudieron cargar las alertas.')
      })
  }

}
