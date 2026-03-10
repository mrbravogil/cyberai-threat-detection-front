import { Component, effect, EventEmitter, input, Output, output } from '@angular/core';

export type ColumnDef<T> = {
  header: string;
  cell: (row:T) => unknown;
  render?: (value:unknown, row:T) => string;
}

@Component({
  selector: 'app-data-table',
  imports: [],
  templateUrl: './data-table.component.html',
 
})
export class DataTableComponent<T> {
  loading = input<boolean>(false);
  error = input<string | null>(null);

  rows = input<T[]>([]);
  columns = input<ColumnDef<T>[]>([]);

  constructor() {
    effect(() => {
      console.log('[DataTable] loading', this.loading());
      console.log('[DataTable] error', this.error());
      console.log('[DataTable] rows len', this.rows()?.length, this.rows());
      console.log('[DataTable] columns', this.columns());
      if (this.rows()?.length && this.columns()?.length) {
        const r0 = this.rows()[0];
        const c0 = this.columns()[0];
        console.log('[DataTable] sample cell', c0.header, c0.cell(r0));
      }
    });
  }
}
