import Alert, { IAlert } from '../models/Alert';
import { Alert as AlertType, AlertCheckResult } from '../types';
import cacheService from './cacheService';

/**
 * Alert Service
 * Handles alert CRUD operations and alert checking logic
 */
class AlertService {
  /**
   * Create a new alert
   * @param alertData - Alert data
   * @returns Created alert
   */
  async createAlert(alertData: Partial<AlertType>): Promise<IAlert> {
    try {
      const alert = new Alert(alertData);
      await alert.save();
      console.log(`✅ Created alert for ${alertData.cryptoSymbol}`);
      return alert;
    } catch (error) {
      console.error('❌ Failed to create alert:', error);
      throw new Error('Failed to create alert');
    }
  }

  /**
   * Get all alerts for a user
   * @param userId - User ID
   * @param activeOnly - Whether to return only active alerts
   * @returns Array of alerts
   */
  async getUserAlerts(userId: string, activeOnly: boolean = false): Promise<IAlert[]> {
    try {
      const query: any = { userId };
      if (activeOnly) {
        query.isActive = true;
      }
      
      const alerts = await Alert.find(query).sort({ createdAt: -1 });
      return alerts;
    } catch (error) {
      console.error('❌ Failed to get user alerts:', error);
      throw new Error('Failed to fetch alerts');
    }
  }

  /**
   * Get alert by ID
   * @param alertId - Alert ID
   * @returns Alert or null
   */
  async getAlertById(alertId: string): Promise<IAlert | null> {
    try {
      return await Alert.findById(alertId);
    } catch (error) {
      console.error('❌ Failed to get alert by ID:', error);
      return null;
    }
  }

  /**
   * Update alert
   * @param alertId - Alert ID
   * @param updateData - Data to update
   * @returns Updated alert or null
   */
  async updateAlert(alertId: string, updateData: Partial<AlertType>): Promise<IAlert | null> {
    try {
      const alert = await Alert.findByIdAndUpdate(
        alertId,
        { $set: updateData },
        { new: true }
      );
      
      if (alert) {
        console.log(`✅ Updated alert ${alertId}`);
      }
      
      return alert;
    } catch (error) {
      console.error('❌ Failed to update alert:', error);
      throw new Error('Failed to update alert');
    }
  }

  /**
   * Delete alert
   * @param alertId - Alert ID
   * @returns True if deleted successfully
   */
  async deleteAlert(alertId: string): Promise<boolean> {
    try {
      const result = await Alert.findByIdAndDelete(alertId);
      if (result) {
        console.log(`✅ Deleted alert ${alertId}`);
        return true;
      }
      return false;
    } catch (error) {
      console.error('❌ Failed to delete alert:', error);
      throw new Error('Failed to delete alert');
    }
  }

  /**
   * Get all active alerts
   * @returns Array of active alerts
   */
  async getAllActiveAlerts(): Promise<IAlert[]> {
    try {
      return await Alert.find({ isActive: true });
    } catch (error) {
      console.error('❌ Failed to get active alerts:', error);
      return [];
    }
  }

  /**
   * Get active alerts for a specific cryptocurrency
   * @param cryptoId - Cryptocurrency ID
   * @returns Array of active alerts
   */
  async getActiveAlertsForCrypto(cryptoId: string): Promise<IAlert[]> {
    try {
      return await Alert.find({ cryptoId, isActive: true });
    } catch (error) {
      console.error('❌ Failed to get alerts for crypto:', error);
      return [];
    }
  }

  /**
   * Check if an alert should be triggered based on current price
   * @param alert - Alert to check
   * @param currentPrice - Current cryptocurrency price
   * @returns Alert check result
   */
  checkAlertTrigger(alert: IAlert, currentPrice: number): AlertCheckResult {
    let triggered = false;

    if (alert.condition === 'above' && currentPrice >= alert.targetPrice) {
      triggered = true;
    } else if (alert.condition === 'below' && currentPrice <= alert.targetPrice) {
      triggered = true;
    }

    return {
      alert: {
        _id: alert._id?.toString(),
        userId: alert.userId,
        cryptoId: alert.cryptoId,
        cryptoSymbol: alert.cryptoSymbol,
        condition: alert.condition,
        targetPrice: alert.targetPrice,
        currentPrice: alert.currentPrice,
        isActive: alert.isActive,
        createdAt: alert.createdAt,
        triggeredAt: alert.triggeredAt,
      },
      triggered,
      currentPrice,
    };
  }

  /**
   * Check all active alerts against current prices
   * @returns Array of triggered alerts
   */
  async checkAllAlerts(): Promise<AlertCheckResult[]> {
    try {
      const activeAlerts = await this.getAllActiveAlerts();
      const triggeredAlerts: AlertCheckResult[] = [];

      // Group alerts by cryptoId for efficient processing
      const alertsByCrypto = new Map<string, IAlert[]>();
      activeAlerts.forEach((alert) => {
        const alerts = alertsByCrypto.get(alert.cryptoId) || [];
        alerts.push(alert);
        alertsByCrypto.set(alert.cryptoId, alerts);
      });

      // Check each cryptocurrency's alerts
      for (const [cryptoId, alerts] of alertsByCrypto) {
        const cachedPrice = await cacheService.getCryptoPrice(cryptoId);
        
        if (!cachedPrice) {
          continue;
        }

        const currentPrice = cachedPrice.current_price;

        for (const alert of alerts) {
          const result = this.checkAlertTrigger(alert, currentPrice);
          
          if (result.triggered) {
            // Update alert as triggered
            await this.updateAlert(alert._id!.toString(), {
              isActive: false,
              triggeredAt: new Date(),
              currentPrice,
            });
            
            triggeredAlerts.push(result);
          }
        }
      }

      if (triggeredAlerts.length > 0) {
        console.log(`🔔 Triggered ${triggeredAlerts.length} alerts`);
      }

      return triggeredAlerts;
    } catch (error) {
      console.error('❌ Failed to check alerts:', error);
      return [];
    }
  }

  /**
   * Deactivate alert
   * @param alertId - Alert ID
   * @returns Updated alert or null
   */
  async deactivateAlert(alertId: string): Promise<IAlert | null> {
    return await this.updateAlert(alertId, { isActive: false });
  }

  /**
   * Reactivate alert
   * @param alertId - Alert ID
   * @returns Updated alert or null
   */
  async reactivateAlert(alertId: string): Promise<IAlert | null> {
    return await this.updateAlert(alertId, { 
      isActive: true,
      triggeredAt: undefined,
    });
  }
}

export default new AlertService();

