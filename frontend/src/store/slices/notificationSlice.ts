import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { AlertNotification } from '../../types';

/**
 * Notification Slice
 * Manages notification state for alerts
 */

interface NotificationState {
  notifications: AlertNotification[];
  maxNotifications: number;
}

const initialState: NotificationState = {
  notifications: [],
  maxNotifications: 10,
};

const notificationSlice = createSlice({
  name: 'notification',
  initialState,
  reducers: {
    /**
     * Add notification
     */
    addNotification: (state, action: PayloadAction<AlertNotification>) => {
      state.notifications.unshift(action.payload);
      
      // Keep only the last N notifications
      if (state.notifications.length > state.maxNotifications) {
        state.notifications = state.notifications.slice(0, state.maxNotifications);
      }
    },
    
    /**
     * Remove notification
     */
    removeNotification: (state, action: PayloadAction<string>) => {
      state.notifications = state.notifications.filter((n) => n.id !== action.payload);
    },
    
    /**
     * Clear all notifications
     */
    clearNotifications: (state) => {
      state.notifications = [];
    },
    
    /**
     * Mark notification as read (if we want to implement this)
     */
    markAsRead: (state, action: PayloadAction<string>) => {
      // This could be extended if we add a 'read' property to notifications
    },
  },
});

export const { 
  addNotification, 
  removeNotification, 
  clearNotifications, 
  markAsRead 
} = notificationSlice.actions;

export default notificationSlice.reducer;

