// components/header/header.ts
import { Component, computed, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { StoreService } from '../../services/store';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './header.html',
  styleUrls: ['./header.scss']
})
export class HeaderComponent {
  private store = inject(StoreService);

  index = computed(() => this.store.selectedIndex());
  indexData = computed(() => this.store.indexData());
  instrument = computed(() => this.store.selectedInstrument());


  currentDate = new Date();
}
