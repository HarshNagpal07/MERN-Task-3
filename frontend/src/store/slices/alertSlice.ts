import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { Alert } from '../../types';
import apiService from '../../services/api';

/**
 * Alert Slice
 * Manages alert data state
 */

interface AlertState {
  alerts: Alert[];
  loading: boolean;
  error: string | null;
  creatingAlert: boolean;
  deletingAlertId: string | null;
}

const initialState: AlertState = {
  alerts: [],
  loading: false,
  error: null,
  creatingAlert: false,
  deletingAlertId: null,
};

/**
 * Async thunk to fetch user alerts
 */
export const fetchUserAlerts = createAsyncThunk(
  'alert/fetchUserAlerts',
  async (userId: string, { rejectWithValue }) => {
    try {
      const alerts = await apiService.getUserAlerts(userId, false);
      return alerts;
    } catch (error: any) {
      return rejectWithValue(error.message || 'Failed to fetch alerts');
    }
  }
);

/**
 * Async thunk to create alert
 */
export const createAlert = createAsyncThunk(
  'alert/createAlert',
  async (alert: Omit<Alert, '_id' | 'createdAt' | 'triggeredAt'>, { rejectWithValue }) => {
    try {
      const newAlert = await apiService.createAlert(alert);
      return newAlert;
    } catch (error: any) {
      return rejectWithValue(error.message || 'Failed to create alert');
    }
  }
);

/**
 * Async thunk to delete alert
 */
export const deleteAlert = createAsyncThunk(
  'alert/deleteAlert',
  async (alertId: string, { rejectWithValue }) => {
    try {
      const success = await apiService.deleteAlert(alertId);
      if (!success) {
        throw new Error('Failed to delete alert');
      }
      return alertId;
    } catch (error: any) {
      return rejectWithValue(error.message || 'Failed to delete alert');
    }
  }
);

/**
 * Async thunk to update alert
 */
export const updateAlert = createAsyncThunk(
  'alert/updateAlert',
  async ({ id, updates }: { id: string; updates: Partial<Alert> }, { rejectWithValue }) => {
    try {
      const updatedAlert = await apiService.updateAlert(id, updates);
      if (!updatedAlert) {
        throw new Error('Failed to update alert');
      }
      return updatedAlert;
    } catch (error: any) {
      return rejectWithValue(error.message || 'Failed to update alert');
    }
  }
);

const alertSlice = createSlice({
  name: 'alert',
  initialState,
  reducers: {
    /**
     * Mark alert as triggered (from WebSocket)
     */
    alertTriggered: (state, action: PayloadAction<Alert>) => {
      const index = state.alerts.findIndex((a) => a._id === action.payload._id);
      
      if (index !== -1) {
        state.alerts[index] = {
          ...state.alerts[index],
          isActive: false,
          triggeredAt: action.payload.triggeredAt,
          currentPrice: action.payload.currentPrice,
        };
      }
    },
    
    /**
     * Clear error
     */
    clearError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    // Fetch user alerts
    builder.addCase(fetchUserAlerts.pending, (state) => {
      state.loading = true;
      state.error = null;
    });
    builder.addCase(fetchUserAlerts.fulfilled, (state, action) => {
      state.loading = false;
      state.alerts = action.payload;
    });
    builder.addCase(fetchUserAlerts.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload as string;
    });
    
    // Create alert
    builder.addCase(createAlert.pending, (state) => {
      state.creatingAlert = true;
      state.error = null;
    });
    builder.addCase(createAlert.fulfilled, (state, action) => {
      state.creatingAlert = false;
      state.alerts.unshift(action.payload);
    });
    builder.addCase(createAlert.rejected, (state, action) => {
      state.creatingAlert = false;
      state.error = action.payload as string;
    });
    
    // Delete alert
    builder.addCase(deleteAlert.pending, (state, action) => {
      state.deletingAlertId = action.meta.arg;
      state.error = null;
    });
    builder.addCase(deleteAlert.fulfilled, (state, action) => {
      state.deletingAlertId = null;
      state.alerts = state.alerts.filter((a) => a._id !== action.payload);
    });
    builder.addCase(deleteAlert.rejected, (state, action) => {
      state.deletingAlertId = null;
      state.error = action.payload as string;
    });
    
    // Update alert
    builder.addCase(updateAlert.fulfilled, (state, action) => {
      const index = state.alerts.findIndex((a) => a._id === action.payload._id);
      if (index !== -1) {
        state.alerts[index] = action.payload;
      }
    });
    builder.addCase(updateAlert.rejected, (state, action) => {
      state.error = action.payload as string;
    });
  },
});

export const { alertTriggered, clearError } = alertSlice.actions;
export default alertSlice.reducer;

