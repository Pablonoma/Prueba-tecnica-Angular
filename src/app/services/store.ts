// services/store.ts (actualizado)
import { Injectable, signal, computed } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class StoreService {
  private _constituents = signal<any[]>([]);
  private _selectedInstrument = signal<any | null>(null);
  private _selectedIndex = signal<string>('IPSA'); 
  private _indexData = signal<any | null>(null); 
  private _period = signal<'1D' | '1M' | '3M' | '6M' | '1A'>('1M');

  constituents = this._constituents;
  selectedInstrument = this._selectedInstrument;
  selectedIndex = this._selectedIndex;
  indexData = this._indexData;
  period = this._period;

  selectedShortName = computed(() => this._selectedInstrument()?.shortName ?? null);

  setConstituents(list: any[]) {
    this._constituents.set(list);
  }

  setInstrument(instr: any | null) {
    this._selectedInstrument.set(instr);
  }

  setIndex(index: string) {
    this._selectedIndex.set(index);
  }

  setIndexData(data: any | null) {
    this._indexData.set(data);
  }

  setPeriod(p: '1D' | '1M' | '3M' | '6M' | '1A') {
    this._period.set(p);
  }
}