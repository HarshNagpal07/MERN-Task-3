import cron from 'node-cron';
import coinGeckoService from './coinGeckoService';
import cacheService from './cacheService';
import alertService from './alertService';
import websocketService from './websocketService';
import { PriceUpdate } from '../types';

/**
 * Scheduler Service
 * Manages scheduled tasks for fetching prices and checking alerts
 */
class SchedulerService {
  private priceUpdateJob: cron.ScheduledTask | null = null;
  private alertCheckJob: cron.ScheduledTask | null = null;

  /**
   * Start all scheduled jobs
   */
  startAll(): void {
    this.startPriceUpdateJob();
    this.startAlertCheckJob();
    console.log('✅ All scheduled jobs started');
  }

  /**
   * Start price update job
   * Fetches cryptocurrency prices and updates cache at regular intervals
   */
  private startPriceUpdateJob(): void {
    // Run every minute
    this.priceUpdateJob = cron.schedule('*/1 * * * *', async () => {
      console.log('⏰ Running scheduled price update...');
      await this.updatePrices();
    });

    // Run immediately on startup
    this.updatePrices();

    console.log('✅ Price update job scheduled (every 1 minute)');
  }

  /**
   * Start alert check job
   * Checks alerts against current prices at regular intervals
   */
  private startAlertCheckJob(): void {
    // Run every 30 seconds
    this.alertCheckJob = cron.schedule('*/30 * * * * *', async () => {
      console.log('⏰ Checking alerts...');
      await this.checkAlerts();
    });

    console.log('✅ Alert check job scheduled (every 30 seconds)');
  }

  /**
   * Update cryptocurrency prices
   * Fetches latest prices from CoinGecko and updates cache
   */
  private async updatePrices(): Promise<void> {
    try {
      // Fetch top cryptocurrencies
      const cryptos = await coinGeckoService.getTopCryptos(20);

      if (cryptos.length === 0) {
        console.warn('⚠️ No cryptocurrencies fetched');
        return;
      }

      // Update cache
      await cacheService.setAllCryptos(cryptos);

      // Prepare price updates for WebSocket broadcast
      const priceUpdates: PriceUpdate[] = cryptos.map((crypto) => ({
        cryptoId: crypto.id,
        symbol: crypto.symbol,
        name: crypto.name,
        price: crypto.current_price,
        priceChange24h: crypto.price_change_percentage_24h,
        timestamp: Date.now(),
      }));

      // Broadcast price updates via WebSocket
      websocketService.broadcastPriceUpdate(priceUpdates);

      console.log(`✅ Updated prices for ${cryptos.length} cryptocurrencies`);
    } catch (error) {
      console.error('❌ Failed to update prices:', error);
    }
  }

  /**
   * Check alerts against current prices
   * Triggers alerts and broadcasts notifications
   */
  private async checkAlerts(): Promise<void> {
    try {
      const triggeredAlerts = await alertService.checkAllAlerts();

      if (triggeredAlerts.length > 0) {
        // Broadcast triggered alerts via WebSocket
        websocketService.broadcastAlerts(triggeredAlerts);
        console.log(`🔔 Processed ${triggeredAlerts.length} triggered alerts`);
      }
    } catch (error) {
      console.error('❌ Failed to check alerts:', error);
    }
  }

  /**
   * Stop all scheduled jobs
   */
  stopAll(): void {
    if (this.priceUpdateJob) {
      this.priceUpdateJob.stop();
      console.log('⏸️ Price update job stopped');
    }

    if (this.alertCheckJob) {
      this.alertCheckJob.stop();
      console.log('⏸️ Alert check job stopped');
    }

    console.log('⏸️ All scheduled jobs stopped');
  }

  /**
   * Manually trigger price update
   */
  async triggerPriceUpdate(): Promise<void> {
    console.log('🔄 Manually triggering price update...');
    await this.updatePrices();
  }

  /**
   * Manually trigger alert check
   */
  async triggerAlertCheck(): Promise<void> {
    console.log('🔄 Manually triggering alert check...');
    await this.checkAlerts();
  }
}

export default new SchedulerService();

