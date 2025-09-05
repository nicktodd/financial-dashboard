import { Component, OnInit } from '@angular/core';
import { Observable } from 'rxjs';
import { Portfolio, Transaction } from '../models/stock.model';
import { PortfolioService } from '../services/portfolio.service';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent implements OnInit {
  portfolio$: Observable<Portfolio>;
  transactions$: Observable<Transaction[]>;
  isLoading = false;

  constructor(private portfolioService: PortfolioService) {
    this.portfolio$ = this.portfolioService.getPortfolio();
    this.transactions$ = this.portfolioService.getTransactions();
  }

  ngOnInit(): void {
    // Component initialization logic can go here
  }
}
