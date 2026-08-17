import { AfterViewInit, Component, ElementRef, OnDestroy, OnChanges,ViewChild, Input, SimpleChanges } from '@angular/core';
import { Chart, ChartData, ChartOptions, registerables } from 'chart.js';

Chart.register(...registerables);

@Component({
  selector: 'app-doughnut-chart',
  imports: [],
  template: `
  <section class="flex h-full w-full items-center justify-center rounded-xl bg-base-300 p-3 shadow-sm">
    <div class="h-full w-full max-w-[220px]">
      <canvas #chartCanvas class="h-full w-full"></canvas>
    </div>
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
    layout: {
      padding: 8
    },
    plugins: {
      legend: {
        display: true,
        position: 'bottom',
        labels: {
          boxWidth: 12,
          font: {
            size: 10
          }
        }
      }
    },
    cutout: '55%'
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
