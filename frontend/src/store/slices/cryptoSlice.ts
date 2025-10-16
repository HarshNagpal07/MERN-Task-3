import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { CryptoCurrency, PriceUpdate } from '../../types';
import apiService from '../../services/api';

/**
 * Crypto Slice
 * Manages cryptocurrency data state
 */

interface CryptoState {
  cryptos: CryptoCurrency[];
  loading: boolean;
  error: string | null;
  lastUpdated: number | null;
}

const initialState: CryptoState = {
  cryptos: [],
  loading: false,
  error: null,
  lastUpdated: null,
};

/**
 * Async thunk to fetch cryptocurrencies
 */
export const fetchCryptos = createAsyncThunk(
  'crypto/fetchCryptos',
  async (_, { rejectWithValue }) => {
    try {
      const cryptos = await apiService.getCryptos();
      return cryptos;
    } catch (error: any) {
      return rejectWithValue(error.message || 'Failed to fetch cryptocurrencies');
    }
  }
);

/**
 * Async thunk to refresh cryptocurrencies
 */
export const refreshCryptos = createAsyncThunk(
  'crypto/refreshCryptos',
  async (_, { rejectWithValue }) => {
    try {
      const cryptos = await apiService.refreshCryptos();
      return cryptos;
    } catch (error: any) {
      return rejectWithValue(error.message || 'Failed to refresh cryptocurrencies');
    }
  }
);

const cryptoSlice = createSlice({
  name: 'crypto',
  initialState,
  reducers: {
    /**
     * Update prices from WebSocket
     */
    updatePrices: (state, action: PayloadAction<PriceUpdate[]>) => {
      const updates = action.payload;
      
      updates.forEach((update) => {
        const index = state.cryptos.findIndex((c) => c.id === update.cryptoId);
        
        if (index !== -1) {
          state.cryptos[index] = {
            ...state.cryptos[index],
            current_price: update.price,
            price_change_percentage_24h: update.priceChange24h,
            last_updated: new Date().toISOString(),
          };
        }
      });
      
      state.lastUpdated = Date.now();
    },
    
    /**
     * Clear error
     */
    clearError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    // Fetch cryptocurrencies
    builder.addCase(fetchCryptos.pending, (state) => {
      state.loading = true;
      state.error = null;
    });
    builder.addCase(fetchCryptos.fulfilled, (state, action) => {
      state.loading = false;
      state.cryptos = action.payload;
      state.lastUpdated = Date.now();
    });
    builder.addCase(fetchCryptos.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload as string;
    });
    
    // Refresh cryptocurrencies
    builder.addCase(refreshCryptos.pending, (state) => {
      state.loading = true;
      state.error = null;
    });
    builder.addCase(refreshCryptos.fulfilled, (state, action) => {
      state.loading = false;
      state.cryptos = action.payload;
      state.lastUpdated = Date.now();
    });
    builder.addCase(refreshCryptos.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload as string;
    });
  },
});

export const { updatePrices, clearError } = cryptoSlice.actions;
export default cryptoSlice.reducer;

