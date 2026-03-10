import { AfterViewInit, Component, ElementRef, OnDestroy, OnChanges,ViewChild, Input, SimpleChanges } from '@angular/core';
import { Chart, ChartData, ChartOptions, registerables } from 'chart.js';

Chart.register(...registerables);

@Component({
  selector: 'app-doughnut-chart',
  imports: [],
  template: `
  <section class="w-full shadow-sm bg-base-300 rounded-xl p-3 h-full">
    <canvas #chartCanvas></canvas>
  </section>
  `,
})
export class DoughnutChart implements AfterViewInit, OnChanges, OnDestroy{
  
  @ViewChild('chartCanvas', {static:false} )
  chartCanvas!: ElementRef<HTMLCanvasElement>;

  @Input({required:true}) data!: ChartData<'doughnut'>
  @Input() options: ChartOptions<'doughnut'> = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {legend: {
      display:true
    }}
  };

  private chart?: Chart<'doughnut'>

  private initChart(): void {
    const ctx = this.chartCanvas.nativeElement.getContext('2d');
    if (!ctx) return;

    this.chart?.destroy();

    this.chart = new Chart(ctx, {
      type: 'doughnut',
      data: this.data ?? {labels: [], datasets: []},
      options: this.options
    })

  }
  ngAfterViewInit(): void {
    this.initChart();
  }

  ngOnChanges(changes: SimpleChanges): void {
    if(!this.chart) return;
    if(changes['options']){
      this.initChart();
      return;
    }
    if(changes['data'] && this.data) {
      this.chart.data = this.data;
      this.chart.update();
    }
  }

  ngOnDestroy(): void {
    this.chart?.destroy();
  }

}
