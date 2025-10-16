import { WebSocketMessage, PriceUpdate, AlertNotification } from '../types';

/**
 * WebSocket Service
 * Manages WebSocket connection for real-time updates
 */
class WebSocketService {
  private ws: WebSocket | null = null;
  private reconnectAttempts = 0;
  private maxReconnectAttempts = 5;
  private reconnectDelay = 3000;
  private listeners: {
    priceUpdate: ((data: PriceUpdate[]) => void)[];
    alertTriggered: ((data: AlertNotification) => void)[];
    connected: (() => void)[];
    disconnected: (() => void)[];
    error: ((error: Event) => void)[];
  } = {
    priceUpdate: [],
    alertTriggered: [],
    connected: [],
    disconnected: [],
    error: [],
  };

  /**
   * Connect to WebSocket server
   */
  connect(url?: string): void {
    const wsUrl = url || import.meta.env.VITE_WS_URL || 'ws://localhost:8080';

    try {
      console.log('Connecting to WebSocket:', wsUrl);
      this.ws = new WebSocket(wsUrl);

      this.ws.onopen = () => {
        console.log('✅ WebSocket connected');
        this.reconnectAttempts = 0;
        this.notifyListeners('connected');
      };

      this.ws.onmessage = (event) => {
        try {
          const message: WebSocketMessage = JSON.parse(event.data);
          this.handleMessage(message);
        } catch (error) {
          console.error('Failed to parse WebSocket message:', error);
        }
      };

      this.ws.onclose = () => {
        console.log('👋 WebSocket disconnected');
        this.notifyListeners('disconnected');
        this.attemptReconnect();
      };

      this.ws.onerror = (error) => {
        console.error('❌ WebSocket error:', error);
        this.notifyListeners('error', error);
      };
    } catch (error) {
      console.error('Failed to create WebSocket connection:', error);
    }
  }

  /**
   * Handle incoming WebSocket messages
   */
  private handleMessage(message: WebSocketMessage): void {
    console.log('📨 WebSocket message:', message.type);

    switch (message.type) {
      case 'CONNECTION_ACK':
        console.log('Connection acknowledged:', message.data);
        break;

      case 'PRICE_UPDATE':
        const priceUpdates = Array.isArray(message.data) ? message.data : [message.data];
        this.notifyListeners('priceUpdate', priceUpdates);
        break;

      case 'ALERT_TRIGGERED':
        const notification: AlertNotification = {
          id: `${message.data.alert._id}-${message.timestamp}`,
          alert: message.data.alert,
          currentPrice: message.data.currentPrice,
          message: message.data.message,
          timestamp: message.timestamp,
        };
        this.notifyListeners('alertTriggered', notification);
        break;

      case 'ERROR':
        console.error('WebSocket error message:', message.data);
        break;

      default:
        console.warn('Unknown message type:', message.type);
    }
  }

  /**
   * Attempt to reconnect to WebSocket
   */
  private attemptReconnect(): void {
    if (this.reconnectAttempts < this.maxReconnectAttempts) {
      this.reconnectAttempts++;
      console.log(`Attempting to reconnect (${this.reconnectAttempts}/${this.maxReconnectAttempts})...`);
      
      setTimeout(() => {
        this.connect();
      }, this.reconnectDelay);
    } else {
      console.error('Max reconnection attempts reached');
    }
  }

  /**
   * Subscribe to price updates
   */
  onPriceUpdate(callback: (data: PriceUpdate[]) => void): () => void {
    this.listeners.priceUpdate.push(callback);
    return () => {
      this.listeners.priceUpdate = this.listeners.priceUpdate.filter(cb => cb !== callback);
    };
  }

  /**
   * Subscribe to alert notifications
   */
  onAlertTriggered(callback: (data: AlertNotification) => void): () => void {
    this.listeners.alertTriggered.push(callback);
    return () => {
      this.listeners.alertTriggered = this.listeners.alertTriggered.filter(cb => cb !== callback);
    };
  }

  /**
   * Subscribe to connection events
   */
  onConnected(callback: () => void): () => void {
    this.listeners.connected.push(callback);
    return () => {
      this.listeners.connected = this.listeners.connected.filter(cb => cb !== callback);
    };
  }

  /**
   * Subscribe to disconnection events
   */
  onDisconnected(callback: () => void): () => void {
    this.listeners.disconnected.push(callback);
    return () => {
      this.listeners.disconnected = this.listeners.disconnected.filter(cb => cb !== callback);
    };
  }

  /**
   * Subscribe to error events
   */
  onError(callback: (error: Event) => void): () => void {
    this.listeners.error.push(callback);
    return () => {
      this.listeners.error = this.listeners.error.filter(cb => cb !== callback);
    };
  }

  /**
   * Notify listeners of events
   */
  private notifyListeners(event: keyof typeof this.listeners, data?: any): void {
    this.listeners[event].forEach((callback) => {
      try {
        callback(data);
      } catch (error) {
        console.error(`Error in ${event} listener:`, error);
      }
    });
  }

  /**
   * Send message to server
   */
  send(message: any): void {
    if (this.ws && this.ws.readyState === WebSocket.OPEN) {
      this.ws.send(JSON.stringify(message));
    } else {
      console.warn('WebSocket is not connected');
    }
  }

  /**
   * Disconnect from WebSocket
   */
  disconnect(): void {
    if (this.ws) {
      this.ws.close();
      this.ws = null;
    }
  }

  /**
   * Check if WebSocket is connected
   */
  isConnected(): boolean {
    return this.ws !== null && this.ws.readyState === WebSocket.OPEN;
  }
}

export default new WebSocketService();

