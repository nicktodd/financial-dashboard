export interface Stock {
  symbol: string;
  name: string;
  currentPrice: number;
  change: number;
  changePercent: number;
  volume: number;
  marketCap: number;
}

export interface Transaction {
  id: string;
  stockSymbol: string;
  type: 'buy' | 'sell';
  quantity: number;
  price: number;
  date: Date;
  fees?: number;
}

export interface PortfolioHolding {
  stock: Stock;
  quantity: number;
  averagePrice: number;
  totalValue: number;
  gainLoss: number;
  gainLossPercent: number;
}

export interface Portfolio {
  holdings: PortfolioHolding[];
  totalValue: number;
  totalGainLoss: number;
  totalGainLossPercent: number;
  cash: number;
}
