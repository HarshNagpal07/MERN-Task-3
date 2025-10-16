import redisClient from '../config/redis';
import { CryptoCurrency, PriceUpdate } from '../types';

/**
 * Cache Service for Redis operations
 * Handles caching of cryptocurrency prices and data
 */
class CacheService {
  private readonly PRICE_KEY_PREFIX = 'crypto:price:';
  private readonly ALL_CRYPTOS_KEY = 'crypto:all';
  private readonly DEFAULT_TTL = parseInt(process.env.CACHE_TTL || '300'); // 5 minutes

  /**
   * Store cryptocurrency price in cache
   * @param cryptoId - Cryptocurrency ID
   * @param data - Cryptocurrency data to cache
   * @param ttl - Time to live in seconds
   */
  async setCryptoPrice(cryptoId: string, data: CryptoCurrency, ttl: number = this.DEFAULT_TTL): Promise<void> {
    try {
      const key = `${this.PRICE_KEY_PREFIX}${cryptoId}`;
      await redisClient.setEx(key, ttl, JSON.stringify(data));
      console.log(`✅ Cached price for ${cryptoId}`);
    } catch (error) {
      console.error(`❌ Failed to cache price for ${cryptoId}:`, error);
    }
  }

  /**
   * Get cryptocurrency price from cache
   * @param cryptoId - Cryptocurrency ID
   * @returns Cached cryptocurrency data or null
   */
  async getCryptoPrice(cryptoId: string): Promise<CryptoCurrency | null> {
    try {
      const key = `${this.PRICE_KEY_PREFIX}${cryptoId}`;
      const data = await redisClient.get(key);
      
      if (!data) {
        return null;
      }

      return JSON.parse(data);
    } catch (error) {
      console.error(`❌ Failed to get cached price for ${cryptoId}:`, error);
      return null;
    }
  }

  /**
   * Store all cryptocurrencies data in cache
   * @param cryptos - Array of cryptocurrency data
   * @param ttl - Time to live in seconds
   */
  async setAllCryptos(cryptos: CryptoCurrency[], ttl: number = this.DEFAULT_TTL): Promise<void> {
    try {
      await redisClient.setEx(this.ALL_CRYPTOS_KEY, ttl, JSON.stringify(cryptos));
      
      // Also cache individual cryptocurrencies
      const promises = cryptos.map((crypto) => this.setCryptoPrice(crypto.id, crypto, ttl));
      await Promise.all(promises);
      
      console.log(`✅ Cached ${cryptos.length} cryptocurrencies`);
    } catch (error) {
      console.error('❌ Failed to cache all cryptocurrencies:', error);
    }
  }

  /**
   * Get all cached cryptocurrencies
   * @returns Array of cached cryptocurrency data or null
   */
  async getAllCryptos(): Promise<CryptoCurrency[] | null> {
    try {
      const data = await redisClient.get(this.ALL_CRYPTOS_KEY);
      
      if (!data) {
        return null;
      }

      return JSON.parse(data);
    } catch (error) {
      console.error('❌ Failed to get all cached cryptocurrencies:', error);
      return null;
    }
  }

  /**
   * Delete cryptocurrency from cache
   * @param cryptoId - Cryptocurrency ID
   */
  async deleteCryptoPrice(cryptoId: string): Promise<void> {
    try {
      const key = `${this.PRICE_KEY_PREFIX}${cryptoId}`;
      await redisClient.del(key);
      console.log(`✅ Deleted cache for ${cryptoId}`);
    } catch (error) {
      console.error(`❌ Failed to delete cache for ${cryptoId}:`, error);
    }
  }

  /**
   * Clear all cryptocurrency cache
   */
  async clearAllCache(): Promise<void> {
    try {
      const keys = await redisClient.keys(`${this.PRICE_KEY_PREFIX}*`);
      if (keys.length > 0) {
        await redisClient.del(keys);
      }
      await redisClient.del(this.ALL_CRYPTOS_KEY);
      console.log('✅ Cleared all cryptocurrency cache');
    } catch (error) {
      console.error('❌ Failed to clear cache:', error);
    }
  }

  /**
   * Check if cache exists for a cryptocurrency
   * @param cryptoId - Cryptocurrency ID
   * @returns True if cache exists
   */
  async hasCachedPrice(cryptoId: string): Promise<boolean> {
    try {
      const key = `${this.PRICE_KEY_PREFIX}${cryptoId}`;
      const exists = await redisClient.exists(key);
      return exists === 1;
    } catch (error) {
      console.error(`❌ Failed to check cache for ${cryptoId}:`, error);
      return false;
    }
  }

  /**
   * Get cache TTL for a cryptocurrency
   * @param cryptoId - Cryptocurrency ID
   * @returns TTL in seconds or -1 if not found
   */
  async getCacheTTL(cryptoId: string): Promise<number> {
    try {
      const key = `${this.PRICE_KEY_PREFIX}${cryptoId}`;
      return await redisClient.ttl(key);
    } catch (error) {
      console.error(`❌ Failed to get TTL for ${cryptoId}:`, error);
      return -1;
    }
  }
}

export default new CacheService();

