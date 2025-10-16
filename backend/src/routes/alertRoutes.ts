import express from 'express';
import * as alertController from '../controllers/alertController';

const router = express.Router();

/**
 * Alert Routes
 */

// POST /api/alerts - Create a new alert
router.post('/', alertController.createAlert);

// GET /api/alerts/user/:userId - Get all alerts for a user
router.get('/user/:userId', alertController.getUserAlerts);

// GET /api/alerts/active - Get all active alerts (admin)
router.get('/active', alertController.getAllActiveAlerts);

// GET /api/alerts/:id - Get alert by ID
router.get('/:id', alertController.getAlertById);

// PUT /api/alerts/:id - Update alert
router.put('/:id', alertController.updateAlert);

// DELETE /api/alerts/:id - Delete alert
router.delete('/:id', alertController.deleteAlert);

export default router;

