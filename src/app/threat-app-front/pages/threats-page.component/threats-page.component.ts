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

  private getDummyPredictions(): ModelPrediction[] {
    return [
      { flowId: 2001, flowTimestamp: '2026-08-16T08:00:00Z', srcIp: '10.0.0.12', dstIp: '172.16.0.48', protocol: 6, id: 101, attack: true, typeAttack: 'DOS', precision: 96.2 },
      { flowId: 2002, flowTimestamp: '2026-08-16T08:05:00Z', srcIp: '10.0.0.17', dstIp: '172.16.0.51', protocol: 17, id: 102, attack: true, typeAttack: 'PORTSCAN', precision: 92.1 },
      { flowId: 2003, flowTimestamp: '2026-08-16T08:10:00Z', srcIp: '10.0.0.22', dstIp: '172.16.0.44', protocol: 6, id: 103, attack: true, typeAttack: 'DDOS', precision: 94.7 },
      { flowId: 2004, flowTimestamp: '2026-08-16T08:15:00Z', srcIp: '10.0.0.33', dstIp: '172.16.0.66', protocol: 6, id: 104, attack: false, typeAttack: 'NORMAL', precision: 88.6 },
      { flowId: 2005, flowTimestamp: '2026-08-16T08:20:00Z', srcIp: '10.0.0.46', dstIp: '172.16.0.35', protocol: 17, id: 105, attack: true, typeAttack: 'PORTSCAN', precision: 90.4 },
      { flowId: 2006, flowTimestamp: '2026-08-16T08:25:00Z', srcIp: '10.0.0.58', dstIp: '172.16.0.74', protocol: 6, id: 106, attack: true, typeAttack: 'MALWARE', precision: 93.9 },
      { flowId: 2007, flowTimestamp: '2026-08-16T08:30:00Z', srcIp: '10.0.0.61', dstIp: '172.16.0.42', protocol: 17, id: 107, attack: true, typeAttack: 'DOS', precision: 95.4 },
      { flowId: 2008, flowTimestamp: '2026-08-16T08:35:00Z', srcIp: '10.0.0.79', dstIp: '172.16.0.29', protocol: 6, id: 108, attack: false, typeAttack: 'NORMAL', precision: 87.2 },
      { flowId: 2009, flowTimestamp: '2026-08-16T08:40:00Z', srcIp: '10.0.0.81', dstIp: '172.16.0.52', protocol: 6, id: 109, attack: true, typeAttack: 'DDOS', precision: 91.8 },
      { flowId: 2010, flowTimestamp: '2026-08-16T08:45:00Z', srcIp: '10.0.0.37', dstIp: '172.16.0.63', protocol: 17, id: 110, attack: true, typeAttack: 'PORTSCAN', precision: 89.7 },
      { flowId: 2011, flowTimestamp: '2026-08-16T08:50:00Z', srcIp: '10.0.0.85', dstIp: '172.16.0.19', protocol: 6, id: 111, attack: true, typeAttack: 'DOS', precision: 97.1 },
      { flowId: 2012, flowTimestamp: '2026-08-16T08:55:00Z', srcIp: '10.0.0.68', dstIp: '172.16.0.27', protocol: 6, id: 112, attack: false, typeAttack: 'NORMAL', precision: 86.9 }
    ];
  }

  load(): void {
    this.loading.set(true);
    this.error.set(null);

    this.api.getAll()
      .subscribe({
        next: data => {
          setTimeout(() => {
            const safeData = data && data.length > 0 ? data : this.getDummyPredictions();
            this.predictions.set(safeData);
            this.loading.set(false);
          }, 900);
        },
        error: () => {
          setTimeout(() => {
            this.predictions.set(this.getDummyPredictions());
            this.loading.set(false);
            this.error.set(null);
          }, 300);
        }
      })
  }

  // onSearchChange(term: string) {
  //   this.searchTerm.set(term);
  // }

}
