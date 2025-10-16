import dotenv from 'dotenv';
import createApp from './app';
import { connectDatabase } from './config/database';
import { connectRedis } from './config/redis';
import websocketService from './services/websocketService';
import schedulerService from './services/schedulerService';

// Load environment variables
dotenv.config();

/**
 * Server initialization and startup
 */
const startServer = async (): Promise<void> => {
  try {
    console.log('🚀 Starting Crypto Monitor Backend...');

    // Connect to MongoDB
    await connectDatabase();

    // Connect to Redis
    await connectRedis();

    // Create Express app
    const app = createApp();
    const PORT = parseInt(process.env.PORT || '5000');

    // Start Express server
    const server = app.listen(PORT, () => {
      console.log(`✅ Express server listening on port ${PORT}`);
    });

    // Initialize WebSocket server
    const WS_PORT = parseInt(process.env.WS_PORT || '8080');
    websocketService.initialize(WS_PORT);

    // Start scheduled jobs
    schedulerService.startAll();

    // Graceful shutdown
    const gracefulShutdown = async (signal: string) => {
      console.log(`\n${signal} received. Starting graceful shutdown...`);

      // Stop scheduled jobs
      schedulerService.stopAll();

      // Close WebSocket server
      websocketService.close();

      // Close Express server
      server.close(() => {
        console.log('👋 Express server closed');
      });

      // Exit process
      setTimeout(() => {
        console.log('👋 Process exiting');
        process.exit(0);
      }, 5000);
    };

    // Handle shutdown signals
    process.on('SIGTERM', () => gracefulShutdown('SIGTERM'));
    process.on('SIGINT', () => gracefulShutdown('SIGINT'));

    console.log('✅ Crypto Monitor Backend started successfully');
  } catch (error) {
    console.error('❌ Failed to start server:', error);
    process.exit(1);
  }
};

// Start the server
startServer();

