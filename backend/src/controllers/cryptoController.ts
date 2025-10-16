import { Request, Response } from 'express';
import coinGeckoService from '../services/coinGeckoService';
import cacheService from '../services/cacheService';

/**
 * Crypto Controller
 * Handles HTTP requests for cryptocurrency data
 */

/**
 * Get all cryptocurrencies
 * Returns cached data if available, otherwise fetches from API
 */
export const getAllCryptos = async (req: Request, res: Response): Promise<void> => {
  try {
    // Try to get from cache first
    let cryptos = await cacheService.getAllCryptos();

    // If cache miss, fetch from API
    if (!cryptos) {
      console.log('Cache miss - fetching from CoinGecko API');
      cryptos = await coinGeckoService.getTopCryptos(20);
      
      if (cryptos.length > 0) {
        await cacheService.setAllCryptos(cryptos);
      }
    }

    res.status(200).json({
      success: true,
      count: cryptos.length,
      data: cryptos,
    });
  } catch (error) {
    console.error('❌ Error fetching cryptocurrencies:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch cryptocurrencies',
      error: error instanceof Error ? error.message : 'Unknown error',
    });
  }
};

/**
 * Get cryptocurrency by ID
 */
export const getCryptoById = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;

    // Try to get from cache first
    let crypto = await cacheService.getCryptoPrice(id);

    // If cache miss, fetch from API
    if (!crypto) {
      console.log(`Cache miss for ${id} - fetching from CoinGecko API`);
      crypto = await coinGeckoService.getCryptoById(id);
      
      if (crypto) {
        await cacheService.setCryptoPrice(id, crypto);
      }
    }

    if (!crypto) {
      res.status(404).json({
        success: false,
        message: `Cryptocurrency ${id} not found`,
      });
      return;
    }

    res.status(200).json({
      success: true,
      data: crypto,
    });
  } catch (error) {
    console.error('❌ Error fetching cryptocurrency:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch cryptocurrency',
      error: error instanceof Error ? error.message : 'Unknown error',
    });
  }
};

/**
 * Refresh cryptocurrency data
 * Forces a fresh fetch from the API
 */
export const refreshCryptos = async (req: Request, res: Response): Promise<void> => {
  try {
    console.log('🔄 Manually refreshing cryptocurrency data...');
    
    const cryptos = await coinGeckoService.getTopCryptos(20);
    
    if (cryptos.length > 0) {
      await cacheService.setAllCryptos(cryptos);
    }

    res.status(200).json({
      success: true,
      message: 'Cryptocurrency data refreshed successfully',
      count: cryptos.length,
      data: cryptos,
    });
  } catch (error) {
    console.error('❌ Error refreshing cryptocurrencies:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to refresh cryptocurrencies',
      error: error instanceof Error ? error.message : 'Unknown error',
    });
  }
};

