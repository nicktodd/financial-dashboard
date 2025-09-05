import { Component, OnInit } from '@angular/core';
import { Observable } from 'rxjs';
import { Stock } from '../models/stock.model';
import { StockService } from '../services/stock.service';

@Component({
  selector: 'app-stock-list',
  templateUrl: './stock-list.component.html',
  styleUrls: ['./stock-list.component.scss']
})
export class StockListComponent implements OnInit {
  stocks$: Observable<Stock[]>;
  displayedColumns: string[] = ['symbol', 'name', 'price', 'change', 'volume'];

  constructor(private stockService: StockService) {
    this.stocks$ = this.stockService.getPopularStocks();
  }

  ngOnInit(): void {
    // Component initialization
  }

  formatNumber(num: number): string {
    if (num >= 1e9) {
      return (num / 1e9).toFixed(1) + 'B';
    } else if (num >= 1e6) {
      return (num / 1e6).toFixed(1) + 'M';
    } else if (num >= 1e3) {
      return (num / 1e3).toFixed(1) + 'K';
    }
    return num.toString();
  }
}
