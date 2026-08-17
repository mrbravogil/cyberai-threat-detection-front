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
    AlertCardComponent,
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

  private getDummyPredictions(): ModelPrediction[] {
    return [
      { flowId: 101, flowTimestamp: '2026-08-16T08:00:00Z', srcIp: '10.0.0.12', dstIp: '172.16.0.48', protocol: 6, id: 1, attack: true, typeAttack: 'DOS', precision: 96 },
      { flowId: 102, flowTimestamp: '2026-08-16T08:05:00Z', srcIp: '10.0.0.17', dstIp: '172.16.0.51', protocol: 17, id: 2, attack: true, typeAttack: 'PORTSCAN', precision: 92 },
      { flowId: 103, flowTimestamp: '2026-08-16T08:10:00Z', srcIp: '10.0.0.22', dstIp: '172.16.0.44', protocol: 6, id: 3, attack: false, typeAttack: 'NORMAL', precision: 88 },
      { flowId: 104, flowTimestamp: '2026-08-16T08:15:00Z', srcIp: '10.0.0.18', dstIp: '172.16.0.35', protocol: 6, id: 4, attack: true, typeAttack: 'DDOS', precision: 93 },
      { flowId: 105, flowTimestamp: '2026-08-16T08:20:00Z', srcIp: '10.0.0.29', dstIp: '172.16.0.42', protocol: 17, id: 5, attack: true, typeAttack: 'PORTSCAN', precision: 89 },
      { flowId: 106, flowTimestamp: '2026-08-16T08:25:00Z', srcIp: '10.0.0.33', dstIp: '172.16.0.66', protocol: 6, id: 6, attack: true, typeAttack: 'DOS', precision: 97 },
      { flowId: 107, flowTimestamp: '2026-08-16T08:30:00Z', srcIp: '10.0.0.46', dstIp: '172.16.0.77', protocol: 6, id: 7, attack: false, typeAttack: 'NORMAL', precision: 91 },
      { flowId: 108, flowTimestamp: '2026-08-16T08:35:00Z', srcIp: '10.0.0.52', dstIp: '172.16.0.22', protocol: 17, id: 8, attack: true, typeAttack: 'MALWARE', precision: 94 },
      { flowId: 109, flowTimestamp: '2026-08-16T08:40:00Z', srcIp: '10.0.0.48', dstIp: '172.16.0.65', protocol: 6, id: 9, attack: true, typeAttack: 'DDOS', precision: 90 },
      { flowId: 110, flowTimestamp: '2026-08-16T08:45:00Z', srcIp: '10.0.0.12', dstIp: '172.16.0.58', protocol: 6, id: 10, attack: false, typeAttack: 'NORMAL', precision: 87 },
      { flowId: 111, flowTimestamp: '2026-08-16T08:50:00Z', srcIp: '10.0.0.11', dstIp: '172.16.0.60', protocol: 17, id: 11, attack: true, typeAttack: 'PORTSCAN', precision: 91 },
      { flowId: 112, flowTimestamp: '2026-08-16T08:55:00Z', srcIp: '10.0.0.66', dstIp: '172.16.0.40', protocol: 6, id: 12, attack: true, typeAttack: 'DOS', precision: 95 },
      { flowId: 113, flowTimestamp: '2026-08-16T09:00:00Z', srcIp: '10.0.0.43', dstIp: '172.16.0.84', protocol: 6, id: 13, attack: true, typeAttack: 'MALWARE', precision: 92 },
      { flowId: 114, flowTimestamp: '2026-08-16T09:05:00Z', srcIp: '10.0.0.59', dstIp: '172.16.0.25', protocol: 17, id: 14, attack: false, typeAttack: 'NORMAL', precision: 89 },
      { flowId: 115, flowTimestamp: '2026-08-16T09:10:00Z', srcIp: '10.0.0.23', dstIp: '172.16.0.53', protocol: 6, id: 15, attack: true, typeAttack: 'PORTSCAN', precision: 90 },
      { flowId: 116, flowTimestamp: '2026-08-16T09:15:00Z', srcIp: '10.0.0.61', dstIp: '172.16.0.17', protocol: 6, id: 16, attack: true, typeAttack: 'DDOS', precision: 96 },
      { flowId: 117, flowTimestamp: '2026-08-16T09:20:00Z', srcIp: '10.0.0.38', dstIp: '172.16.0.83', protocol: 17, id: 17, attack: true, typeAttack: 'DOS', precision: 94 },
      { flowId: 118, flowTimestamp: '2026-08-16T09:25:00Z', srcIp: '10.0.0.72', dstIp: '172.16.0.39', protocol: 6, id: 18, attack: false, typeAttack: 'NORMAL', precision: 88 },
      { flowId: 119, flowTimestamp: '2026-08-16T09:30:00Z', srcIp: '10.0.0.77', dstIp: '172.16.0.70', protocol: 17, id: 19, attack: true, typeAttack: 'PORTSCAN', precision: 90 },
      { flowId: 120, flowTimestamp: '2026-08-16T09:35:00Z', srcIp: '10.0.0.81', dstIp: '172.16.0.29', protocol: 6, id: 20, attack: true, typeAttack: 'MALWARE', precision: 93 }
    ];
  }

  private getDummyAlerts(): AlertResponse[] {
    return [
      { id: 1, name: 'Port scan detected', details: 'Multiple SYN probes detected against 172.16.0.44 on ports 22, 80 and 443.' },
      { id: 2, name: 'High traffic burst', details: 'Unexpected spike in outbound traffic from 10.0.0.12 to the public gateway.' },
      { id: 3, name: 'Suspicious DNS query', details: 'Repeated connections to domains with high threat score and low reputation.' },
      { id: 4, name: 'DDoS pattern', details: 'Flux of packet floods consistent with a volumetric denial-of-service attack.' },
      { id: 5, name: 'Malware beaconing', details: 'Periodic C2 callback seen from host 10.0.0.77 to 192.168.10.8.' },
      { id: 6, name: 'Credential brute force', details: 'Multiple failed SSH login attempts against the admin node.' },
      { id: 7, name: 'Ransomware indicator', details: 'Encryption behavior detected in a high-value endpoint using unusual file churn.' },
      { id: 8, name: 'VPN anomaly', details: 'External access through an untrusted VPN tunnel triggered policy review.' }
    ];
  }

  loadPreds(): void {
    this.loadingPred.set(true);
    this.error.set(null);

    this.api.getAll()
      .subscribe({
        next: (data) => {
          setTimeout(() => {
            const safeData = data && data.length > 0 ? data : this.getDummyPredictions();
            this.predictions.set(safeData);
            this.loadingPred.set(false);
          }, 900);
        },
        error: () => {
          setTimeout(() => {
            this.predictions.set(this.getDummyPredictions());
            this.loadingPred.set(false);
            this.error.set(null);
          }, 300);
        }
      });
  }

  loadAlerts(): void {
    this.loadingAlerts.set(true);
    this.errorMsg.set(null);
    this.alertSvc.getAll()
      .subscribe({
        next: (data) => {
          setTimeout(() => {
            const safeData = data && data.length > 0 ? data : this.getDummyAlerts();
            this.alerts.set(safeData);
            this.loadingAlerts.set(false);
          }, 600);
        },
        error: () => {
          setTimeout(() => {
            this.alerts.set(this.getDummyAlerts());
            this.loadingAlerts.set(false);
            this.errorMsg.set(null);
          }, 300);
        }
      });
  }

}
