import React, { useEffect, useState } from 'react';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { fetchCryptos, refreshCryptos } from '../store/slices/cryptoSlice';
import { CryptoCard } from './CryptoCard';
import { RefreshCw, Wifi, WifiOff } from 'lucide-react';
import { CryptoCurrency } from '../types';

/**
 * CryptoDashboard Component
 * Main dashboard displaying all cryptocurrencies
 */

interface CryptoDashboardProps {
  onSelectForAlert: (crypto: CryptoCurrency) => void;
  isWebSocketConnected: boolean;
}

export const CryptoDashboard: React.FC<CryptoDashboardProps> = ({
  onSelectForAlert,
  isWebSocketConnected,
}) => {
  const dispatch = useAppDispatch();
  const { cryptos, loading, error, lastUpdated } = useAppSelector((state) => state.crypto);
  const [isRefreshing, setIsRefreshing] = useState(false);

  useEffect(() => {
    // Fetch cryptocurrencies on mount
    dispatch(fetchCryptos());
  }, [dispatch]);

  const handleRefresh = async () => {
    setIsRefreshing(true);
    await dispatch(refreshCryptos());
    setIsRefreshing(false);
  };

  const formatLastUpdated = (): string => {
    if (!lastUpdated) return 'Never';
    
    const seconds = Math.floor((Date.now() - lastUpdated) / 1000);
    
    if (seconds < 60) return `${seconds}s ago`;
    if (seconds < 3600) return `${Math.floor(seconds / 60)}m ago`;
    return `${Math.floor(seconds / 3600)}h ago`;
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">
              Cryptocurrency Dashboard
            </h2>
            <p className="text-sm text-gray-600">
              Real-time cryptocurrency prices and market data
            </p>
          </div>
          
          <div className="flex items-center gap-4">
            {/* WebSocket Connection Status */}
            <div className={`flex items-center gap-2 px-3 py-2 rounded-lg ${
              isWebSocketConnected 
                ? 'bg-green-100 text-green-700' 
                : 'bg-gray-100 text-gray-500'
            }`}>
              {isWebSocketConnected ? (
                <>
                  <Wifi className="w-4 h-4" />
                  <span className="text-sm font-medium">Live</span>
                </>
              ) : (
                <>
                  <WifiOff className="w-4 h-4" />
                  <span className="text-sm font-medium">Offline</span>
                </>
              )}
            </div>

            {/* Refresh Button */}
            <button
              onClick={handleRefresh}
              disabled={isRefreshing || loading}
              className="flex items-center gap-2 px-4 py-2 bg-primary-600 hover:bg-primary-700 disabled:bg-gray-400 text-white font-medium rounded-lg transition-colors duration-200"
            >
              <RefreshCw className={`w-4 h-4 ${isRefreshing ? 'animate-spin' : ''}`} />
              <span>Refresh</span>
            </button>
          </div>
        </div>

        {/* Last Updated */}
        <div className="mt-4 text-sm text-gray-500">
          Last updated: {formatLastUpdated()}
        </div>
      </div>

      {/* Error Message */}
      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
          <p className="font-medium">Error loading cryptocurrencies</p>
          <p className="text-sm">{error}</p>
        </div>
      )}

      {/* Loading State */}
      {loading && cryptos.length === 0 && (
        <div className="flex items-center justify-center py-12">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
        </div>
      )}

      {/* Crypto Grid */}
      {!loading && cryptos.length === 0 && !error && (
        <div className="text-center py-12">
          <p className="text-gray-500">No cryptocurrencies available</p>
        </div>
      )}

      {cryptos.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {cryptos.map((crypto) => (
            <CryptoCard
              key={crypto.id}
              crypto={crypto}
              onSelectForAlert={onSelectForAlert}
            />
          ))}
        </div>
      )}
    </div>
  );
};

