import { useEffect } from 'react';
import { useAppDispatch } from '../store/hooks';
import { updatePrices } from '../store/slices/cryptoSlice';
import { alertTriggered } from '../store/slices/alertSlice';
import { addNotification } from '../store/slices/notificationSlice';
import websocketService from '../services/websocket';
import { PriceUpdate, AlertNotification } from '../types';
import { toast } from 'react-toastify';

/**
 * Custom hook for WebSocket connection and event handling
 */
export const useWebSocket = () => {
  const dispatch = useAppDispatch();

  useEffect(() => {
    // Connect to WebSocket
    websocketService.connect();

    // Subscribe to price updates
    const unsubscribePriceUpdate = websocketService.onPriceUpdate((updates: PriceUpdate[]) => {
      dispatch(updatePrices(updates));
    });

    // Subscribe to alert notifications
    const unsubscribeAlert = websocketService.onAlertTriggered((notification: AlertNotification) => {
      // Update alert state
      dispatch(alertTriggered(notification.alert));
      
      // Add notification
      dispatch(addNotification(notification));
      
      // Show toast notification
      toast.success(notification.message, {
        position: 'top-right',
        autoClose: 5000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
      });
    });

    // Subscribe to connection events
    const unsubscribeConnected = websocketService.onConnected(() => {
      console.log('WebSocket connected');
      toast.info('Connected to real-time updates', {
        position: 'bottom-right',
        autoClose: 2000,
      });
    });

    const unsubscribeDisconnected = websocketService.onDisconnected(() => {
      console.log('WebSocket disconnected');
      toast.warning('Disconnected from real-time updates', {
        position: 'bottom-right',
        autoClose: 2000,
      });
    });

    // Cleanup on unmount
    return () => {
      unsubscribePriceUpdate();
      unsubscribeAlert();
      unsubscribeConnected();
      unsubscribeDisconnected();
      websocketService.disconnect();
    };
  }, [dispatch]);

  return {
    isConnected: websocketService.isConnected(),
  };
};

