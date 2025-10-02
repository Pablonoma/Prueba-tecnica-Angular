import { Component, effect } from '@angular/core';
import { CommonModule } from '@angular/common';
import { StoreService } from '../../services/store';
import { InstrumentService } from '../../services/instrument';

@Component({
  selector: 'app-summary',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './summary.html'
})
export class SummaryComponent {
  selected: any = null;
  summaryData: any = null;

  constructor(private store: StoreService, private instService: InstrumentService) {
    effect(() => {
      const val = this.store.selectedInstrument();
      this.selected = val;
      if (val?.codeInstrument) {
        this.instService.getSummary(val.codeInstrument).subscribe({
          next: (s) => (this.summaryData = s.data), 
          error: () => (this.summaryData = null)
        });
      } else {
        this.summaryData = null;
      }
    });
  }
}