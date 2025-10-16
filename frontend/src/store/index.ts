import { configureStore } from '@reduxjs/toolkit';
import cryptoReducer from './slices/cryptoSlice';
import alertReducer from './slices/alertSlice';
import notificationReducer from './slices/notificationSlice';

/**
 * Redux Store Configuration
 */
export const store = configureStore({
  reducer: {
    crypto: cryptoReducer,
    alert: alertReducer,
    notification: notificationReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false,
    }),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

