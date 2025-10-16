import axios, { AxiosInstance } from 'axios';
import { CryptoCurrency, Alert, ApiResponse } from '../types';

/**
 * API Service
 * Handles all HTTP requests to the backend API
 */
class ApiService {
  private api: AxiosInstance;

  constructor() {
    this.api = axios.create({
      baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
      timeout: 10000,
      headers: {
        'Content-Type': 'application/json',
      },
    });

    // Request interceptor
    this.api.interceptors.request.use(
      (config) => {
        console.log(`API Request: ${config.method?.toUpperCase()} ${config.url}`);
        return config;
      },
      (error) => {
        console.error('API Request Error:', error);
        return Promise.reject(error);
      }
    );

    // Response interceptor
    this.api.interceptors.response.use(
      (response) => response,
      (error) => {
        console.error('API Response Error:', error.response?.data || error.message);
        return Promise.reject(error);
      }
    );
  }

  /**
   * Fetch all cryptocurrencies
   */
  async getCryptos(): Promise<CryptoCurrency[]> {
    const response = await this.api.get<ApiResponse<CryptoCurrency[]>>('/cryptos');
    return response.data.data || [];
  }

  /**
   * Fetch cryptocurrency by ID
   */
  async getCryptoById(id: string): Promise<CryptoCurrency | null> {
    try {
      const response = await this.api.get<ApiResponse<CryptoCurrency>>(`/cryptos/${id}`);
      return response.data.data || null;
    } catch (error) {
      console.error(`Failed to fetch crypto ${id}:`, error);
      return null;
    }
  }

  /**
   * Refresh cryptocurrency data
   */
  async refreshCryptos(): Promise<CryptoCurrency[]> {
    const response = await this.api.post<ApiResponse<CryptoCurrency[]>>('/cryptos/refresh');
    return response.data.data || [];
  }

  /**
   * Create a new alert
   */
  async createAlert(alert: Omit<Alert, '_id' | 'createdAt' | 'triggeredAt'>): Promise<Alert> {
    const response = await this.api.post<ApiResponse<Alert>>('/alerts', alert);
    return response.data.data!;
  }

  /**
   * Get all alerts for a user
   */
  async getUserAlerts(userId: string, activeOnly: boolean = false): Promise<Alert[]> {
    const response = await this.api.get<ApiResponse<Alert[]>>(
      `/alerts/user/${userId}`,
      { params: { activeOnly } }
    );
    return response.data.data || [];
  }

  /**
   * Get alert by ID
   */
  async getAlertById(id: string): Promise<Alert | null> {
    try {
      const response = await this.api.get<ApiResponse<Alert>>(`/alerts/${id}`);
      return response.data.data || null;
    } catch (error) {
      console.error(`Failed to fetch alert ${id}:`, error);
      return null;
    }
  }

  /**
   * Update alert
   */
  async updateAlert(id: string, updates: Partial<Alert>): Promise<Alert | null> {
    try {
      const response = await this.api.put<ApiResponse<Alert>>(`/alerts/${id}`, updates);
      return response.data.data || null;
    } catch (error) {
      console.error(`Failed to update alert ${id}:`, error);
      return null;
    }
  }

  /**
   * Delete alert
   */
  async deleteAlert(id: string): Promise<boolean> {
    try {
      await this.api.delete(`/alerts/${id}`);
      return true;
    } catch (error) {
      console.error(`Failed to delete alert ${id}:`, error);
      return false;
    }
  }

  /**
   * Get all active alerts
   */
  async getAllActiveAlerts(): Promise<Alert[]> {
    const response = await this.api.get<ApiResponse<Alert[]>>('/alerts/active');
    return response.data.data || [];
  }
}

export default new ApiService();

