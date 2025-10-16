import express, { Application } from 'express';
import cors from 'cors';
import cryptoRoutes from './routes/cryptoRoutes';
import alertRoutes from './routes/alertRoutes';
import { errorHandler, notFoundHandler } from './middleware/errorHandler';

/**
 * Express Application Setup
 */
const createApp = (): Application => {
  const app = express();

  // Middleware
  app.use(cors({
    origin: process.env.FRONTEND_URL || 'http://localhost:3000',
    credentials: true,
  }));
  
  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));

  // Request logging middleware
  app.use((req, res, next) => {
    console.log(`${req.method} ${req.path}`);
    next();
  });

  // Health check endpoint
  app.get('/health', (req, res) => {
    res.status(200).json({
      success: true,
      message: 'Crypto Monitor API is running',
      timestamp: new Date().toISOString(),
    });
  });

  // API Routes
  app.use('/api/cryptos', cryptoRoutes);
  app.use('/api/alerts', alertRoutes);

  // Error handling
  app.use(notFoundHandler);
  app.use(errorHandler);

  return app;
};

export default createApp;

