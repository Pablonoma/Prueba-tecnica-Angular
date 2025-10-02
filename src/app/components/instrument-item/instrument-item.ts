import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
@Component({
  selector: 'app-instrument-item',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './instrument-item.html',
  styleUrls: ['./instrument-item.scss']
})
export class InstrumentItemComponent {
  @Input() instrument: any;
}
