import React from 'react';
import { CryptoCurrency } from '../types';
import { TrendingUp, TrendingDown } from 'lucide-react';

/**
 * CryptoCard Component
 * Displays individual cryptocurrency information
 */

interface CryptoCardProps {
  crypto: CryptoCurrency;
  onSelectForAlert?: (crypto: CryptoCurrency) => void;
}

export const CryptoCard: React.FC<CryptoCardProps> = ({ crypto, onSelectForAlert }) => {
  const isPriceUp = crypto.price_change_percentage_24h >= 0;

  const formatPrice = (price: number): string => {
    if (price >= 1) {
      return `$${price.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
    } else {
      return `$${price.toFixed(6)}`;
    }
  };

  const formatMarketCap = (marketCap: number): string => {
    if (marketCap >= 1e12) {
      return `$${(marketCap / 1e12).toFixed(2)}T`;
    } else if (marketCap >= 1e9) {
      return `$${(marketCap / 1e9).toFixed(2)}B`;
    } else if (marketCap >= 1e6) {
      return `$${(marketCap / 1e6).toFixed(2)}M`;
    }
    return `$${marketCap.toLocaleString()}`;
  };

  return (
    <div className="bg-white rounded-lg shadow-md hover:shadow-lg transition-all duration-300 p-6 border border-gray-100">
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <h3 className="text-xl font-bold text-gray-900 mb-1">{crypto.name}</h3>
          <p className="text-sm text-gray-500 uppercase">{crypto.symbol}</p>
        </div>
        <div className={`flex items-center gap-1 px-3 py-1 rounded-full ${
          isPriceUp ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
        }`}>
          {isPriceUp ? (
            <TrendingUp className="w-4 h-4" />
          ) : (
            <TrendingDown className="w-4 h-4" />
          )}
          <span className="text-sm font-semibold">
            {crypto.price_change_percentage_24h.toFixed(2)}%
          </span>
        </div>
      </div>

      <div className="space-y-3">
        <div>
          <p className="text-3xl font-bold text-gray-900">
            {formatPrice(crypto.current_price)}
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4 pt-3 border-t border-gray-100">
          <div>
            <p className="text-xs text-gray-500 mb-1">Market Cap</p>
            <p className="text-sm font-semibold text-gray-900">
              {formatMarketCap(crypto.market_cap)}
            </p>
          </div>
          <div>
            <p className="text-xs text-gray-500 mb-1">24h Volume</p>
            <p className="text-sm font-semibold text-gray-900">
              {formatMarketCap(crypto.total_volume)}
            </p>
          </div>
        </div>

        {onSelectForAlert && (
          <button
            onClick={() => onSelectForAlert(crypto)}
            className="w-full mt-4 px-4 py-2 bg-primary-600 hover:bg-primary-700 text-white font-medium rounded-lg transition-colors duration-200"
          >
            Set Alert
          </button>
        )}
      </div>
    </div>
  );
};

