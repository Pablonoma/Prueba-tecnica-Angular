import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { TableModule } from 'primeng/table';
import { StoreService } from '../../services/store'; 

@Component({
  selector: 'app-instrument-list',
  standalone: true,
  imports: [CommonModule, TableModule],
  templateUrl: './instrument-list.html',
  styleUrls: ['./instrument-list.scss']
})
export class InstrumentListComponent implements OnInit {
  instruments: any[] = [];

  constructor(
    private http: HttpClient,
    private store: StoreService 
  ) {}

ngOnInit(): void {
this.http.get<any>('assets/json-angular/constituyentes/constituensList.json')
  .subscribe(data => {
    console.log('JSON recibido:', data);
    this.instruments = data.data?.constituents ?? data.constituents ?? data;
    this.store.setConstituents(this.instruments); 
  });
}


  onRowSelect(instrument: any) {
    console.log('Instrumento seleccionado:', instrument);
    this.store.setInstrument(instrument);
  }
}


