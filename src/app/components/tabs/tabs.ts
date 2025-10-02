import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ButtonModule } from 'primeng/button'; 
import { StoreService } from '../../services/store';
import { InstrumentService } from '../../services/instrument';

@Component({
  selector: 'app-tabs',
  standalone: true,
  imports: [CommonModule, ButtonModule], 
  templateUrl: './tabs.html'
})
export class TabsComponent {
  tabs = ['IPSA','IGPA','NASDAQ','DOWJONES','SP/BVL'];
  active = 'IPSA';
  private instrumentService = inject(InstrumentService);
  private store = inject(StoreService);

  constructor() {
    this.change('IPSA'); // Init
  }

  change(tab: string) {
    this.active = tab;
    this.store.setIndex(tab);
    this.instrumentService.getConstituents(tab).subscribe(data => {
      const list = data?.data?.constituents ?? data?.constituents ?? data;
      this.store.setConstituents(list);
      this.store.setInstrument(null); 
    });
    this.instrumentService.getIndexSummary(tab).subscribe(data => {
      this.store.setIndexData(data?.data ?? data);
    });
  }
}
