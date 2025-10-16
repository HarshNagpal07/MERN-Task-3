import { Request, Response } from 'express';
import alertService from '../services/alertService';
import Joi from 'joi';

/**
 * Alert Controller
 * Handles HTTP requests for alert management
 */

/**
 * Validation schema for creating alerts
 */
const createAlertSchema = Joi.object({
  userId: Joi.string().required(),
  cryptoId: Joi.string().required(),
  cryptoSymbol: Joi.string().required(),
  condition: Joi.string().valid('above', 'below').required(),
  targetPrice: Joi.number().positive().required(),
  isActive: Joi.boolean().default(true),
});

/**
 * Validation schema for updating alerts
 */
const updateAlertSchema = Joi.object({
  condition: Joi.string().valid('above', 'below'),
  targetPrice: Joi.number().positive(),
  isActive: Joi.boolean(),
});

/**
 * Create a new alert
 */
export const createAlert = async (req: Request, res: Response): Promise<void> => {
  try {
    // Validate request body
    const { error, value } = createAlertSchema.validate(req.body);
    
    if (error) {
      res.status(400).json({
        success: false,
        message: 'Validation error',
        error: error.details[0].message,
      });
      return;
    }

    // Create alert
    const alert = await alertService.createAlert(value);

    res.status(201).json({
      success: true,
      message: 'Alert created successfully',
      data: alert,
    });
  } catch (error) {
    console.error('❌ Error creating alert:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to create alert',
      error: error instanceof Error ? error.message : 'Unknown error',
    });
  }
};

/**
 * Get all alerts for a user
 */
export const getUserAlerts = async (req: Request, res: Response): Promise<void> => {
  try {
    const { userId } = req.params;
    const activeOnly = req.query.activeOnly === 'true';

    const alerts = await alertService.getUserAlerts(userId, activeOnly);

    res.status(200).json({
      success: true,
      count: alerts.length,
      data: alerts,
    });
  } catch (error) {
    console.error('❌ Error fetching user alerts:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch alerts',
      error: error instanceof Error ? error.message : 'Unknown error',
    });
  }
};

/**
 * Get alert by ID
 */
export const getAlertById = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;

    const alert = await alertService.getAlertById(id);

    if (!alert) {
      res.status(404).json({
        success: false,
        message: 'Alert not found',
      });
      return;
    }

    res.status(200).json({
      success: true,
      data: alert,
    });
  } catch (error) {
    console.error('❌ Error fetching alert:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch alert',
      error: error instanceof Error ? error.message : 'Unknown error',
    });
  }
};

/**
 * Update alert
 */
export const updateAlert = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;

    // Validate request body
    const { error, value } = updateAlertSchema.validate(req.body);
    
    if (error) {
      res.status(400).json({
        success: false,
        message: 'Validation error',
        error: error.details[0].message,
      });
      return;
    }

    const alert = await alertService.updateAlert(id, value);

    if (!alert) {
      res.status(404).json({
        success: false,
        message: 'Alert not found',
      });
      return;
    }

    res.status(200).json({
      success: true,
      message: 'Alert updated successfully',
      data: alert,
    });
  } catch (error) {
    console.error('❌ Error updating alert:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to update alert',
      error: error instanceof Error ? error.message : 'Unknown error',
    });
  }
};

/**
 * Delete alert
 */
export const deleteAlert = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;

    const success = await alertService.deleteAlert(id);

    if (!success) {
      res.status(404).json({
        success: false,
        message: 'Alert not found',
      });
      return;
    }

    res.status(200).json({
      success: true,
      message: 'Alert deleted successfully',
    });
  } catch (error) {
    console.error('❌ Error deleting alert:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to delete alert',
      error: error instanceof Error ? error.message : 'Unknown error',
    });
  }
};

/**
 * Get all active alerts (for admin/debugging)
 */
export const getAllActiveAlerts = async (req: Request, res: Response): Promise<void> => {
  try {
    const alerts = await alertService.getAllActiveAlerts();

    res.status(200).json({
      success: true,
      count: alerts.length,
      data: alerts,
    });
  } catch (error) {
    console.error('❌ Error fetching active alerts:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch active alerts',
      error: error instanceof Error ? error.message : 'Unknown error',
    });
  }
};

