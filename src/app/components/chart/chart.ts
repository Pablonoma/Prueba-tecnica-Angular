import { Component, effect, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Chart, registerables, ChartData, ChartOptions, ChartTypeRegistry } from 'chart.js';
import { BaseChartDirective } from 'ng2-charts';
import { StoreService } from '../../services/store';
import { InstrumentService } from '../../services/instrument';
import { ButtonModule } from 'primeng/button';


interface StrictChartData<T extends keyof ChartTypeRegistry> extends ChartData<T, number[], string> {
  labels: string[]; 
}

Chart.register(...registerables);

@Component({
  selector: 'app-chart',
  standalone: true,
  imports: [CommonModule, BaseChartDirective, ButtonModule],
  templateUrl: './chart.html',
  styleUrls: ['./chart.scss']
})
export class ChartComponent {
  chartData = signal<StrictChartData<'line'>>({
    labels: [], 
    datasets: [{
      data: [],
      label: 'Precio',
      borderColor: '#36A2EB',
      backgroundColor: 'rgba(54, 162, 235, 0.2)',
      fill: true
    }]
  });
  chartOptions: ChartOptions = {
  responsive: true,
  maintainAspectRatio: false, 
  scales: {
    y: { beginAtZero: false }
  }
};

  constructor(public store: StoreService, private instService: InstrumentService) {
    effect(() => {
      const instr = this.store.selectedInstrument();
      const period = this.store.period();
      console.log('Instrumento:', instr, 'Periodo:', period);
      if (instr?.codeInstrument) {
        this.instService.getHistory(instr.codeInstrument).subscribe(history => {
          console.log('Datos de history:', history);
          const chartDataRaw = history?.data?.chart ?? history?.chart ?? [];
          console.log('Datos crudos chart:', chartDataRaw);
          if (chartDataRaw && Array.isArray(chartDataRaw) && chartDataRaw.length > 0) {
            const filteredData = this.filterByPeriod(chartDataRaw, period);
            console.log('Datos filtrados:', filteredData);
            if (filteredData.length > 0) {
              this.chartData.set({
                labels: filteredData.map((item: any) => this.parseDate(item.datetimeLastPrice) || ''),
                datasets: [{
                  data: filteredData.map((item: any) => item.lastPrice || 0),
                  label: instr.shortName || 'Precio',
                  borderColor: '#36A2EB',
                  backgroundColor: 'rgba(54, 162, 235, 0.2)',
                  fill: true
                }]
              });
            } else {
              this.chartData.set({
                labels: [],
                datasets: [{
                  data: [],
                  label: 'Sin datos para este periodo',
                  borderColor: '#36A2EB',
                  backgroundColor: 'rgba(54, 162, 235, 0.2)',
                  fill: true
                }]
              });
              console.warn('No hay datos para el periodo seleccionado:', period);
            }
          } else {
            this.chartData.set({
              labels: [],
              datasets: [{
                data: [],
                label: 'Sin datos',
                borderColor: '#36A2EB',
                backgroundColor: 'rgba(54, 162, 235, 0.2)',
                fill: true
              }]
            });
            console.warn('No se encontraron datos válidos en chart:', chartDataRaw);
          }
        }, error => {
          console.error('Error al obtener history:', error);
          this.chartData.set({
            labels: [],
            datasets: [{ data: [], label: 'Error', borderColor: '#36A2EB', backgroundColor: 'rgba(54, 162, 235, 0.2)' }]
          });
        });
      } else {
        this.chartData.set({
          labels: [],
          datasets: [{ data: [], label: 'Sin datos', borderColor: '#36A2EB', backgroundColor: 'rgba(54, 162, 235, 0.2)', fill: true }]
        });
      }
    }, { allowSignalWrites: true });
  }

  private parseDate(dateStr: string): string {
    if (!dateStr) return '';
    
    const formats = [
      dateStr, 
      dateStr.replace(' ', 'T') + '-03:00', 
      dateStr.replace(/\s/, 'T').replace(/(\d{2})-(\d{2})-(\d{4})/, '$3-$2-$1T') + '-03:00' 
    ];
    for (const format of formats) {
      const date = new Date(format);
      if (!isNaN(date.getTime())) {
        return date.toISOString().split('T')[0]; 
      }
    }
    console.warn('Fecha inválida:', dateStr);
    return '';
  }

  private filterByPeriod(data: any[], period: string): any[] {
    console.log('Filtrando por periodo:', period);
    const latestDate = new Date('2024-11-06T14:26:46-03:00'); 
    let daysToFilter: number;
    switch (period) {
      case '1D': daysToFilter = 1; break;
      case '1M': daysToFilter = 30; break;
      case '3M': daysToFilter = 90; break;
      case '6M': daysToFilter = 180; break;
      case '1A': daysToFilter = 365; break;
      default: daysToFilter = 0; 
    }
    const cutoff = new Date(latestDate);
    cutoff.setDate(latestDate.getDate() - daysToFilter); 
    console.log('Cutoff date:', cutoff.toISOString());
    return data.filter((item: any) => {
      const itemDate = new Date(this.parseDate(item.datetimeLastPrice));
      console.log('Item date:', !isNaN(itemDate.getTime()) ? itemDate.toISOString() : 'Invalid', 'vs Cutoff:', cutoff.toISOString());
      return !isNaN(itemDate.getTime()) && itemDate <= latestDate && itemDate >= cutoff;
    });
  }
}