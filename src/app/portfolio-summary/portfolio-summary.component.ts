import { Component, Input } from '@angular/core';
import { Portfolio } from '../models/stock.model';

@Component({
  selector: 'app-portfolio-summary',
  templateUrl: './portfolio-summary.component.html',
  styleUrls: ['./portfolio-summary.component.scss']
})
export class PortfolioSummaryComponent {
  @Input() portfolio: Portfolio | null = null;

  constructor() { }
}
