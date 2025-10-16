import { WebSocket, WebSocketServer } from 'ws';
import { WebSocketMessage, PriceUpdate, AlertCheckResult } from '../types';

/**
 * WebSocket Service
 * Manages WebSocket connections and broadcasts real-time updates
 */
class WebSocketService {
  private wss: WebSocketServer | null = null;
  private clients: Set<WebSocket> = new Set();

  /**
   * Initialize WebSocket server
   * @param port - WebSocket server port
   */
  initialize(port: number): void {
    this.wss = new WebSocketServer({ port });

    this.wss.on('connection', (ws: WebSocket) => {
      console.log('✅ New WebSocket client connected');
      this.clients.add(ws);

      // Send connection acknowledgment
      this.sendToClient(ws, {
        type: 'CONNECTION_ACK',
        data: { message: 'Connected to Crypto Monitor WebSocket' },
        timestamp: Date.now(),
      });

      // Handle client messages
      ws.on('message', (message: string) => {
        try {
          const data = JSON.parse(message.toString());
          console.log('📨 Received message from client:', data);
          // Handle specific client messages if needed
        } catch (error) {
          console.error('❌ Failed to parse client message:', error);
        }
      });

      // Handle client disconnect
      ws.on('close', () => {
        console.log('👋 WebSocket client disconnected');
        this.clients.delete(ws);
      });

      // Handle errors
      ws.on('error', (error) => {
        console.error('❌ WebSocket error:', error);
        this.clients.delete(ws);
      });
    });

    console.log(`✅ WebSocket server started on port ${port}`);
  }

  /**
   * Send message to a specific client
   * @param client - WebSocket client
   * @param message - Message to send
   */
  private sendToClient(client: WebSocket, message: WebSocketMessage): void {
    if (client.readyState === WebSocket.OPEN) {
      try {
        client.send(JSON.stringify(message));
      } catch (error) {
        console.error('❌ Failed to send message to client:', error);
      }
    }
  }

  /**
   * Broadcast message to all connected clients
   * @param message - Message to broadcast
   */
  private broadcast(message: WebSocketMessage): void {
    const messageStr = JSON.stringify(message);
    let sentCount = 0;

    this.clients.forEach((client) => {
      if (client.readyState === WebSocket.OPEN) {
        try {
          client.send(messageStr);
          sentCount++;
        } catch (error) {
          console.error('❌ Failed to broadcast to client:', error);
        }
      }
    });

    if (sentCount > 0) {
      console.log(`📡 Broadcasted ${message.type} to ${sentCount} clients`);
    }
  }

  /**
   * Broadcast price update to all clients
   * @param priceUpdate - Price update data
   */
  broadcastPriceUpdate(priceUpdate: PriceUpdate | PriceUpdate[]): void {
    this.broadcast({
      type: 'PRICE_UPDATE',
      data: priceUpdate,
      timestamp: Date.now(),
    });
  }

  /**
   * Broadcast alert triggered to specific user or all clients
   * @param alertResult - Alert check result
   */
  broadcastAlertTriggered(alertResult: AlertCheckResult): void {
    const message: WebSocketMessage = {
      type: 'ALERT_TRIGGERED',
      data: {
        alert: alertResult.alert,
        currentPrice: alertResult.currentPrice,
        message: `${alertResult.alert.cryptoSymbol.toUpperCase()} price ${alertResult.alert.condition} $${alertResult.alert.targetPrice}`,
      },
      timestamp: Date.now(),
    };

    // In a production app, you'd filter clients by userId
    // For this implementation, we broadcast to all clients
    this.broadcast(message);
  }

  /**
   * Broadcast multiple alerts
   * @param alertResults - Array of alert check results
   */
  broadcastAlerts(alertResults: AlertCheckResult[]): void {
    alertResults.forEach((result) => {
      if (result.triggered) {
        this.broadcastAlertTriggered(result);
      }
    });
  }

  /**
   * Get number of connected clients
   * @returns Number of connected clients
   */
  getConnectedClientsCount(): number {
    return this.clients.size;
  }

  /**
   * Close WebSocket server
   */
  close(): void {
    if (this.wss) {
      this.clients.forEach((client) => {
        client.close();
      });
      this.clients.clear();
      this.wss.close();
      console.log('👋 WebSocket server closed');
    }
  }
}

export default new WebSocketService();

