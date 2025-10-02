
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class InstrumentService {
  private base = 'assets/json-angular';

  constructor(private http: HttpClient) {}

  getConstituents(index = 'IPSA'): Observable<any> {
    const file = index === 'IPSA' ? 'constituensList.json' : `constituensList-${index}.json`; 
    return this.http.get(`${this.base}/constituyentes/${file}`);
  }

  getSummary(codeInstrument: string): Observable<any> {
    return this.http.get(`${this.base}/resumen/${codeInstrument}.json`);
  }

  getHistory(codeInstrument: string): Observable<any> {
    return this.http.get(`${this.base}/history/history-${codeInstrument}.json`);
  }

  getIndexSummary(index: string): Observable<any> {
    return this.http.get(`${this.base}/resumen/${index}.json`); 
  }
}