/**
 * Type definitions for the application
 */

export interface CryptoCurrency {
  id: string;
  symbol: string;
  name: string;
  current_price: number;
  price_change_percentage_24h: number;
  market_cap: number;
  total_volume: number;
  last_updated: string;
}

export interface Alert {
  _id?: string;
  userId: string;
  cryptoId: string;
  cryptoSymbol: string;
  condition: 'above' | 'below';
  targetPrice: number;
  currentPrice?: number;
  isActive: boolean;
  createdAt?: Date;
  triggeredAt?: Date;
}

export interface PriceUpdate {
  cryptoId: string;
  symbol: string;
  name: string;
  price: number;
  priceChange24h: number;
  timestamp: number;
}

export interface WebSocketMessage {
  type: 'PRICE_UPDATE' | 'ALERT_TRIGGERED' | 'CONNECTION_ACK' | 'ERROR';
  data?: any;
  timestamp: number;
}

export interface AlertCheckResult {
  alert: Alert;
  triggered: boolean;
  currentPrice: number;
}

