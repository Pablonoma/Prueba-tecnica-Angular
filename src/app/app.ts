import { Component, signal } from '@angular/core';
import { InstrumentListComponent } from './components/instrument-list/instrument-list';
import { HeaderComponent } from './components/header/header';
import { SummaryComponent } from './components/summary/summary';
import { ChartComponent } from './components/chart/chart';
import { TabsComponent } from './components/tabs/tabs';
import { SearchBarComponent } from './components/search-bar/search-bar';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    HeaderComponent,
    ChartComponent,
    SummaryComponent,
    SearchBarComponent,
    InstrumentListComponent,
    TabsComponent
  ],
  templateUrl: './app.html', 
  styleUrls: ['./app.scss']
})
export class AppComponent {
  protected readonly title = signal('bolsa-app');

  onSearch(query: string) {
    console.log('Buscando:', query);
  
  }
}