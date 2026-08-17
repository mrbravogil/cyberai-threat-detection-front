import { Component, DestroyRef, inject, OnInit, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ModelPrediction } from '../../interfaces/modelprediction';
import { FlowsUploadService } from '../../services/flows-upload.service';
import { ModelPredictionService } from '../../services/model-prediction.service';
import { ColumnDef, DataTableComponent } from '../../components/data-table.component/data-table.component';

@Component({
  selector: 'app-results-page.component',
  imports: [DataTableComponent],
  templateUrl: './results-page.component.html',
})
export class ResultsPageComponent implements OnInit{

  private api = inject(ModelPredictionService);
  private refresh = inject(FlowsUploadService);
  private destroyRef = inject(DestroyRef);

  loading = signal(true);
  error = signal<string | null>(null)
  modelpredictions = signal<ModelPrediction[]>([]);

  columns: ColumnDef<ModelPrediction>[] = [
    {header: 'Flow ID', cell: (r:ModelPrediction) => r.flowId},
    {header: 'Timestamp', cell: (r:ModelPrediction) => r.flowTimestamp},
    {header: 'Src Ip', cell: (r:ModelPrediction) => r.srcIp},
    {header: 'Dst Ip', cell: (r:ModelPrediction) => r.dstIp},
    {header: 'Protocol', cell: (r:ModelPrediction) => r.protocol},
    {header: 'Attack', cell: (r:ModelPrediction) => r.attack},
    {header: 'Type of Attack', cell: (r:ModelPrediction) => r.typeAttack},
    {header: 'Precision', cell: (r:ModelPrediction) => r.precision.toFixed(2)},
    {header: 'Prediction ID', cell: (r:ModelPrediction) => r.id},
  ];

  ngOnInit(): void {
    this.load();
    this.refresh.refresh$
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(() => this.load());
  }

  private getDummyPredictions(): ModelPrediction[] {
    return [
      { flowId: 3001, flowTimestamp: '2026-08-16T08:00:00Z', srcIp: '10.0.0.12', dstIp: '172.16.0.48', protocol: 6, id: 301, attack: true, typeAttack: 'DOS', precision: 96.2 },
      { flowId: 3002, flowTimestamp: '2026-08-16T08:03:00Z', srcIp: '10.0.0.25', dstIp: '172.16.0.67', protocol: 17, id: 302, attack: true, typeAttack: 'PORTSCAN', precision: 91.8 },
      { flowId: 3003, flowTimestamp: '2026-08-16T08:06:00Z', srcIp: '10.0.0.41', dstIp: '172.16.0.99', protocol: 6, id: 303, attack: false, typeAttack: 'NORMAL', precision: 88.4 },
      { flowId: 3004, flowTimestamp: '2026-08-16T08:09:00Z', srcIp: '10.0.0.72', dstIp: '172.16.0.40', protocol: 6, id: 304, attack: true, typeAttack: 'DDOS', precision: 94.3 },
      { flowId: 3005, flowTimestamp: '2026-08-16T08:12:00Z', srcIp: '10.0.0.58', dstIp: '172.16.0.21', protocol: 17, id: 305, attack: true, typeAttack: 'PORTSCAN', precision: 90.5 },
      { flowId: 3006, flowTimestamp: '2026-08-16T08:15:00Z', srcIp: '10.0.0.84', dstIp: '172.16.0.61', protocol: 6, id: 306, attack: true, typeAttack: 'MALWARE', precision: 92.6 },
      { flowId: 3007, flowTimestamp: '2026-08-16T08:18:00Z', srcIp: '10.0.0.31', dstIp: '172.16.0.52', protocol: 6, id: 307, attack: true, typeAttack: 'DOS', precision: 97.0 },
      { flowId: 3008, flowTimestamp: '2026-08-16T08:21:00Z', srcIp: '10.0.0.93', dstIp: '172.16.0.75', protocol: 17, id: 308, attack: false, typeAttack: 'NORMAL', precision: 85.7 },
      { flowId: 3009, flowTimestamp: '2026-08-16T08:24:00Z', srcIp: '10.0.0.52', dstIp: '172.16.0.83', protocol: 6, id: 309, attack: true, typeAttack: 'DDOS', precision: 95.2 },
      { flowId: 3010, flowTimestamp: '2026-08-16T08:27:00Z', srcIp: '10.0.0.19', dstIp: '172.16.0.46', protocol: 17, id: 310, attack: true, typeAttack: 'PORTSCAN', precision: 89.3 },
      { flowId: 3011, flowTimestamp: '2026-08-16T08:30:00Z', srcIp: '10.0.0.66', dstIp: '172.16.0.18', protocol: 6, id: 311, attack: true, typeAttack: 'DOS', precision: 96.7 },
      { flowId: 3012, flowTimestamp: '2026-08-16T08:33:00Z', srcIp: '10.0.0.49', dstIp: '172.16.0.55', protocol: 6, id: 312, attack: false, typeAttack: 'NORMAL', precision: 87.9 }
    ];
  }

  load(): void {
    this.loading.set(true);
    this.error.set(null);

    this.api.getAll()
    .subscribe({
      next: (data) => {
        setTimeout(() => {
          const safeData = data && data.length > 0 ? data : this.getDummyPredictions();
          this.modelpredictions.set(safeData);
          this.loading.set(false);
        }, 900);
      },
      error: () => {
        setTimeout(() => {
          this.modelpredictions.set(this.getDummyPredictions());
          this.loading.set(false);
          this.error.set(null);
        }, 300);
      }
    })
  }
}
