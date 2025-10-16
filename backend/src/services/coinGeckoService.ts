import axios, { AxiosInstance } from 'axios';
import { CryptoCurrency } from '../types';

/**
 * CoinGecko API Service
 * Handles fetching cryptocurrency data from CoinGecko API
 */
class CoinGeckoService {
  private api: AxiosInstance;
  private apiKey: string;

  constructor() {
    this.apiKey = process.env.COINGECKO_API_KEY || '';
    const baseURL = process.env.COINGECKO_BASE_URL || 'https://api.coingecko.com/api/v3';

    this.api = axios.create({
      baseURL,
      timeout: 10000,
      headers: {
        'Accept': 'application/json',
        ...(this.apiKey && { 'x-cg-demo-api-key': this.apiKey }),
      },
    });

    // Add request interceptor for logging
    this.api.interceptors.request.use(
      (config) => {
        console.log(`🌐 CoinGecko API Request: ${config.method?.toUpperCase()} ${config.url}`);
        return config;
      },
      (error) => {
        console.error('❌ CoinGecko API Request Error:', error);
        return Promise.reject(error);
      }
    );

    // Add response interceptor for error handling
    this.api.interceptors.response.use(
      (response) => response,
      (error) => {
        if (error.response) {
          console.error('❌ CoinGecko API Error:', error.response.status, error.response.data);
        } else if (error.request) {
          console.error('❌ CoinGecko API No Response:', error.message);
        }
        return Promise.reject(error);
      }
    );
  }

  /**
   * Fetch top cryptocurrencies by market cap
   * @param limit - Number of cryptocurrencies to fetch
   * @returns Array of cryptocurrency data
   */
  async getTopCryptos(limit: number = 20): Promise<CryptoCurrency[]> {
    try {
      const response = await this.api.get('/coins/markets', {
        params: {
          vs_currency: 'usd',
          order: 'market_cap_desc',
          per_page: limit,
          page: 1,
          sparkline: false,
          price_change_percentage: '24h',
        },
      });

      return response.data.map((crypto: any) => ({
        id: crypto.id,
        symbol: crypto.symbol,
        name: crypto.name,
        current_price: crypto.current_price,
        price_change_percentage_24h: crypto.price_change_percentage_24h,
        market_cap: crypto.market_cap,
        total_volume: crypto.total_volume,
        last_updated: crypto.last_updated,
      }));
    } catch (error) {
      console.error('❌ Failed to fetch cryptocurrencies:', error);
      throw new Error('Failed to fetch cryptocurrency data');
    }
  }

  /**
   * Fetch specific cryptocurrency by ID
   * @param cryptoId - Cryptocurrency ID (e.g., 'bitcoin')
   * @returns Cryptocurrency data
   */
  async getCryptoById(cryptoId: string): Promise<CryptoCurrency | null> {
    try {
      const response = await this.api.get(`/coins/markets`, {
        params: {
          vs_currency: 'usd',
          ids: cryptoId,
          sparkline: false,
          price_change_percentage: '24h',
        },
      });

      if (response.data.length === 0) {
        return null;
      }

      const crypto = response.data[0];
      return {
        id: crypto.id,
        symbol: crypto.symbol,
        name: crypto.name,
        current_price: crypto.current_price,
        price_change_percentage_24h: crypto.price_change_percentage_24h,
        market_cap: crypto.market_cap,
        total_volume: crypto.total_volume,
        last_updated: crypto.last_updated,
      };
    } catch (error) {
      console.error(`❌ Failed to fetch crypto ${cryptoId}:`, error);
      return null;
    }
  }

  /**
   * Fetch multiple cryptocurrencies by IDs
   * @param cryptoIds - Array of cryptocurrency IDs
   * @returns Array of cryptocurrency data
   */
  async getCryptosByIds(cryptoIds: string[]): Promise<CryptoCurrency[]> {
    try {
      if (cryptoIds.length === 0) {
        return [];
      }

      const response = await this.api.get('/coins/markets', {
        params: {
          vs_currency: 'usd',
          ids: cryptoIds.join(','),
          sparkline: false,
          price_change_percentage: '24h',
        },
      });

      return response.data.map((crypto: any) => ({
        id: crypto.id,
        symbol: crypto.symbol,
        name: crypto.name,
        current_price: crypto.current_price,
        price_change_percentage_24h: crypto.price_change_percentage_24h,
        market_cap: crypto.market_cap,
        total_volume: crypto.total_volume,
        last_updated: crypto.last_updated,
      }));
    } catch (error) {
      console.error('❌ Failed to fetch cryptocurrencies by IDs:', error);
      return [];
    }
  }
}

export default new CoinGeckoService();

