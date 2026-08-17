import { AfterViewInit, Component, ElementRef, Input, OnChanges, OnDestroy, SimpleChanges, ViewChild } from '@angular/core';
import { Chart, ChartData, ChartOptions, registerables } from 'chart.js';

Chart.register(...registerables);

@Component({
  selector: 'app-bar-chart',
  imports: [],
  template: `
  <section class="w-full h-full shadow-sm bg-base-300 rounded-xl p-4">
  <canvas #chartCanvas></canvas>
  </section>`
})

export class BarChartComponent implements AfterViewInit, OnChanges, OnDestroy{

	@ViewChild('chartCanvas', {static:false}) 
	chartCanvas!: ElementRef<HTMLCanvasElement>;

	@Input({required:true}) data!: ChartData<'bar'>;
	@Input() options: ChartOptions<'bar'> = {
		responsive: true,
		maintainAspectRatio: false,
		scales: {y: {beginAtZero:true}},
		plugins: {legend: { display: false}}
	};

	private chart?: Chart<'bar'>;

	// creacion del chart
	private initChart(): void {
		const ctx = this.chartCanvas.nativeElement.getContext('2d');
		if (!ctx) return;
	
		this.chart?.destroy();
	
		this.chart = new Chart(ctx, {
			type: 'bar',
			data: this.data ?? {labels: [], datasets: []},
			options: this.options
		})
	  }
	
	ngAfterViewInit(): void {
		this.initChart();
  	}

  // actualizar cuando hayan cambios
  ngOnChanges(changes: SimpleChanges): void {
	if(!this.chart) return;
	if(changes['data'] && this.data) {
		this.chart.data.labels = this.data.labels ?? [];
		this.chart.data.datasets = this.data.datasets ?? [];
	}
	if(changes['options'] && this.options)
		this.chart.options = this.options;

	this.chart.update();
  }

  ngOnDestroy(): void {
	this.chart?.destroy();
  }
}