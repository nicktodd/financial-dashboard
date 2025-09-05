import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { Stock } from '../models/stock.model';

@Injectable({
  providedIn: 'root'
})
export class StockService {

  constructor() { }

  getPopularStocks(): Observable<Stock[]> {
    const popularStocks: Stock[] = [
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
      },
      {
        symbol: 'AMZN',
        name: 'Amazon.com Inc.',
        currentPrice: 143.75,
        change: -0.89,
        changePercent: -0.61,
        volume: 32145678,
        marketCap: 1490000000000
      },
      {
        symbol: 'TSLA',
        name: 'Tesla Inc.',
        currentPrice: 248.50,
        change: 8.32,
        changePercent: 3.47,
        volume: 89234567,
        marketCap: 791000000000
      },
      {
        symbol: 'NVDA',
        name: 'NVIDIA Corporation',
        currentPrice: 875.28,
        change: 15.67,
        changePercent: 1.82,
        volume: 45678901,
        marketCap: 2160000000000
      }
    ];

    return of(popularStocks);
  }

  searchStock(symbol: string): Observable<Stock | null> {
    // Simple mock implementation - in real app would search for specific stock
    return of(null);
  }
}
