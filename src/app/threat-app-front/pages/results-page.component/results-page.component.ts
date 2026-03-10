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

  load(): void {
    this.loading.set(true);
    this.error.set(null);

    this.api.getAll()
    .subscribe({
      next: (data) => {
        setTimeout(() => {
          this.modelpredictions.set(data ?? []);
          this.loading.set(false);
        }, 900);
      },
      error: () => this.error.set('No se pudieron cargar las predicciones.')
    })
  }
}
