import { Injectable } from '@angular/core';
import { Observable, BehaviorSubject, of } from 'rxjs';
import { Portfolio, PortfolioHolding, Transaction, Stock } from '../models/stock.model';

@Injectable({
  providedIn: 'root'
})
export class PortfolioService {
  private portfolioSubject = new BehaviorSubject<Portfolio>(this.getMockPortfolio());
  private transactionsSubject = new BehaviorSubject<Transaction[]>(this.getMockTransactions());

  constructor() { }

  getPortfolio(): Observable<Portfolio> {
    return this.portfolioSubject.asObservable();
  }

  getTransactions(): Observable<Transaction[]> {
    return this.transactionsSubject.asObservable();
  }

  addTransaction(transaction: Transaction): void {
    const currentTransactions = this.transactionsSubject.value;
    this.transactionsSubject.next([...currentTransactions, transaction]);
    this.updatePortfolioFromTransactions();
  }

  private getMockPortfolio(): Portfolio {
    const mockStocks: Stock[] = [
      {
        symbol: 'AAPL',
        name: 'Apple Inc.',
        currentPrice: 175.43,
        change: 2.15,
        changePercent: 1.24,
        volume: 48234567,
        marketCap: 2734000000000
      },
      {
        symbol: 'GOOGL',
        name: 'Alphabet Inc.',
        currentPrice: 142.56,
        change: -1.23,
        changePercent: -0.85,
        volume: 23456789,
        marketCap: 1780000000000
      },
      {
        symbol: 'MSFT',
        name: 'Microsoft Corporation',
        currentPrice: 378.91,
        change: 4.67,
        changePercent: 1.25,
        volume: 18765432,
        marketCap: 2820000000000
      }
    ];

    const holdings: PortfolioHolding[] = mockStocks.map(stock => ({
      stock,
      quantity: Math.floor(Math.random() * 50) + 10,
      averagePrice: stock.currentPrice * (0.9 + Math.random() * 0.2),
      totalValue: 0,
      gainLoss: 0,
      gainLossPercent: 0
    }));

    // Calculate derived values
    holdings.forEach(holding => {
      holding.totalValue = holding.quantity * holding.stock.currentPrice;
      const totalCost = holding.quantity * holding.averagePrice;
      holding.gainLoss = holding.totalValue - totalCost;
      holding.gainLossPercent = (holding.gainLoss / totalCost) * 100;
    });

    const totalValue = holdings.reduce((sum, holding) => sum + holding.totalValue, 0);
    const totalCost = holdings.reduce((sum, holding) => sum + (holding.quantity * holding.averagePrice), 0);
    const totalGainLoss = totalValue - totalCost;

    return {
      holdings,
      totalValue,
      totalGainLoss,
      totalGainLossPercent: (totalGainLoss / totalCost) * 100,
      cash: 15000
    };
  }

  private getMockTransactions(): Transaction[] {
    return [
      {
        id: '1',
        stockSymbol: 'AAPL',
        type: 'buy',
        quantity: 20,
        price: 170.25,
        date: new Date('2024-01-15'),
        fees: 9.99
      },
      {
        id: '2',
        stockSymbol: 'GOOGL',
        type: 'buy',
        quantity: 15,
        price: 138.75,
        date: new Date('2024-02-10'),
        fees: 9.99
      },
      {
        id: '3',
        stockSymbol: 'MSFT',
        type: 'buy',
        quantity: 25,
        price: 365.80,
        date: new Date('2024-02-28'),
        fees: 9.99
      },
      {
        id: '4',
        stockSymbol: 'AAPL',
        type: 'sell',
        quantity: 5,
        price: 174.20,
        date: new Date('2024-08-15'),
        fees: 9.99
      }
    ];
  }

  private updatePortfolioFromTransactions(): void {
    // Simple implementation - in real app would calculate based on all transactions
    this.portfolioSubject.next(this.getMockPortfolio());
  }
}
