import React, { useState, useEffect } from 'react';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { createAlert } from '../store/slices/alertSlice';
import { CryptoCurrency } from '../types';
import { X, Bell } from 'lucide-react';
import { toast } from 'react-toastify';

/**
 * AlertForm Component
 * Form for creating new price alerts
 */

interface AlertFormProps {
  selectedCrypto?: CryptoCurrency;
  onClose: () => void;
  userId: string;
}

export const AlertForm: React.FC<AlertFormProps> = ({ selectedCrypto, onClose, userId }) => {
  const dispatch = useAppDispatch();
  const { cryptos } = useAppSelector((state) => state.crypto);
  const { creatingAlert } = useAppSelector((state) => state.alert);

  const [formData, setFormData] = useState({
    cryptoId: selectedCrypto?.id || '',
    condition: 'above' as 'above' | 'below',
    targetPrice: selectedCrypto?.current_price || 0,
  });

  useEffect(() => {
    if (selectedCrypto) {
      setFormData((prev) => ({
        ...prev,
        cryptoId: selectedCrypto.id,
        targetPrice: selectedCrypto.current_price,
      }));
    }
  }, [selectedCrypto]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.cryptoId) {
      toast.error('Please select a cryptocurrency');
      return;
    }

    if (formData.targetPrice <= 0) {
      toast.error('Target price must be greater than 0');
      return;
    }

    const crypto = cryptos.find((c) => c.id === formData.cryptoId);
    if (!crypto) {
      toast.error('Selected cryptocurrency not found');
      return;
    }

    try {
      await dispatch(
        createAlert({
          userId,
          cryptoId: formData.cryptoId,
          cryptoSymbol: crypto.symbol,
          condition: formData.condition,
          targetPrice: formData.targetPrice,
          isActive: true,
        })
      ).unwrap();

      toast.success('Alert created successfully!');
      onClose();
    } catch (error) {
      toast.error('Failed to create alert');
    }
  };

  const selectedCryptoData = cryptos.find((c) => c.id === formData.cryptoId);

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-xl max-w-md w-full p-6">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2">
            <Bell className="w-6 h-6 text-primary-600" />
            <h2 className="text-2xl font-bold text-gray-900">Create Alert</h2>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Cryptocurrency Selection */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Cryptocurrency
            </label>
            <select
              value={formData.cryptoId}
              onChange={(e) => setFormData({ ...formData, cryptoId: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
              required
            >
              <option value="">Select cryptocurrency</option>
              {cryptos.map((crypto) => (
                <option key={crypto.id} value={crypto.id}>
                  {crypto.name} ({crypto.symbol.toUpperCase()}) - ${crypto.current_price.toFixed(2)}
                </option>
              ))}
            </select>
          </div>

          {/* Current Price Display */}
          {selectedCryptoData && (
            <div className="bg-gray-50 rounded-lg p-4">
              <p className="text-sm text-gray-600 mb-1">Current Price</p>
              <p className="text-2xl font-bold text-gray-900">
                ${selectedCryptoData.current_price.toLocaleString('en-US', {
                  minimumFractionDigits: 2,
                  maximumFractionDigits: 2,
                })}
              </p>
            </div>
          )}

          {/* Condition Selection */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Alert Condition
            </label>
            <div className="grid grid-cols-2 gap-4">
              <button
                type="button"
                onClick={() => setFormData({ ...formData, condition: 'above' })}
                className={`px-4 py-3 rounded-lg font-medium transition-colors ${
                  formData.condition === 'above'
                    ? 'bg-green-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                Above
              </button>
              <button
                type="button"
                onClick={() => setFormData({ ...formData, condition: 'below' })}
                className={`px-4 py-3 rounded-lg font-medium transition-colors ${
                  formData.condition === 'below'
                    ? 'bg-red-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                Below
              </button>
            </div>
          </div>

          {/* Target Price */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Target Price ($)
            </label>
            <input
              type="number"
              step="0.01"
              min="0"
              value={formData.targetPrice}
              onChange={(e) =>
                setFormData({ ...formData, targetPrice: parseFloat(e.target.value) || 0 })
              }
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
              placeholder="Enter target price"
              required
            />
          </div>

          {/* Alert Preview */}
          {selectedCryptoData && formData.targetPrice > 0 && (
            <div className="bg-primary-50 border border-primary-200 rounded-lg p-4">
              <p className="text-sm text-primary-900">
                Alert will trigger when{' '}
                <span className="font-bold">{selectedCryptoData.name}</span> price goes{' '}
                <span className="font-bold">{formData.condition}</span>{' '}
                <span className="font-bold">${formData.targetPrice.toFixed(2)}</span>
              </p>
            </div>
          )}

          {/* Submit Button */}
          <div className="flex gap-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 font-medium rounded-lg hover:bg-gray-50 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={creatingAlert}
              className="flex-1 px-4 py-2 bg-primary-600 hover:bg-primary-700 disabled:bg-gray-400 text-white font-medium rounded-lg transition-colors"
            >
              {creatingAlert ? 'Creating...' : 'Create Alert'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

