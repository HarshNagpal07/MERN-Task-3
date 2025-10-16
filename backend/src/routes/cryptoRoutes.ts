import express from 'express';
import * as cryptoController from '../controllers/cryptoController';

const router = express.Router();

/**
 * Cryptocurrency Routes
 */

// GET /api/cryptos - Get all cryptocurrencies
router.get('/', cryptoController.getAllCryptos);

// GET /api/cryptos/refresh - Refresh cryptocurrency data
router.post('/refresh', cryptoController.refreshCryptos);

// GET /api/cryptos/:id - Get cryptocurrency by ID
router.get('/:id', cryptoController.getCryptoById);

export default router;

