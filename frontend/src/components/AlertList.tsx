import React, { useEffect } from 'react';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { fetchUserAlerts, deleteAlert } from '../store/slices/alertSlice';
import { Bell, Trash2, CheckCircle, Clock } from 'lucide-react';
import { toast } from 'react-toastify';

/**
 * AlertList Component
 * Displays list of user's alerts with management options
 */

interface AlertListProps {
  userId: string;
}

export const AlertList: React.FC<AlertListProps> = ({ userId }) => {
  const dispatch = useAppDispatch();
  const { alerts, loading, deletingAlertId } = useAppSelector((state) => state.alert);

  useEffect(() => {
    dispatch(fetchUserAlerts(userId));
  }, [dispatch, userId]);

  const handleDelete = async (alertId: string) => {
    if (!window.confirm('Are you sure you want to delete this alert?')) {
      return;
    }

    try {
      await dispatch(deleteAlert(alertId)).unwrap();
      toast.success('Alert deleted successfully');
    } catch (error) {
      toast.error('Failed to delete alert');
    }
  };

  const formatDate = (dateString?: string): string => {
    if (!dateString) return 'N/A';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const activeAlerts = alerts.filter((a) => a.isActive);
  const triggeredAlerts = alerts.filter((a) => !a.isActive && a.triggeredAt);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <div className="flex items-center gap-2 mb-2">
          <Bell className="w-6 h-6 text-primary-600" />
          <h2 className="text-2xl font-bold text-gray-900">My Alerts</h2>
        </div>
        <p className="text-sm text-gray-600">
          Manage your price alerts and view triggered notifications
        </p>
      </div>

      {/* Loading State */}
      {loading && (
        <div className="flex items-center justify-center py-12">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600"></div>
        </div>
      )}

      {/* No Alerts */}
      {!loading && alerts.length === 0 && (
        <div className="bg-white rounded-lg shadow-md p-12 text-center">
          <Bell className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-gray-900 mb-2">No alerts yet</h3>
          <p className="text-gray-600">
            Create your first alert by clicking "Set Alert" on any cryptocurrency
          </p>
        </div>
      )}

      {/* Active Alerts */}
      {activeAlerts.length > 0 && (
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center gap-2 mb-4">
            <Clock className="w-5 h-5 text-blue-600" />
            <h3 className="text-lg font-bold text-gray-900">
              Active Alerts ({activeAlerts.length})
            </h3>
          </div>
          <div className="space-y-3">
            {activeAlerts.map((alert) => (
              <div
                key={alert._id}
                className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:border-primary-300 transition-colors"
              >
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-bold text-gray-900 uppercase">
                      {alert.cryptoSymbol}
                    </span>
                    <span
                      className={`px-2 py-1 rounded text-xs font-medium ${
                        alert.condition === 'above'
                          ? 'bg-green-100 text-green-700'
                          : 'bg-red-100 text-red-700'
                      }`}
                    >
                      {alert.condition}
                    </span>
                    <span className="text-gray-600">
                      ${alert.targetPrice.toFixed(2)}
                    </span>
                  </div>
                  <p className="text-sm text-gray-500">
                    Created: {formatDate(alert.createdAt)}
                  </p>
                </div>
                <button
                  onClick={() => handleDelete(alert._id!)}
                  disabled={deletingAlertId === alert._id}
                  className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors disabled:opacity-50"
                  title="Delete alert"
                >
                  {deletingAlertId === alert._id ? (
                    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-red-600"></div>
                  ) : (
                    <Trash2 className="w-5 h-5" />
                  )}
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Triggered Alerts */}
      {triggeredAlerts.length > 0 && (
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center gap-2 mb-4">
            <CheckCircle className="w-5 h-5 text-green-600" />
            <h3 className="text-lg font-bold text-gray-900">
              Triggered Alerts ({triggeredAlerts.length})
            </h3>
          </div>
          <div className="space-y-3">
            {triggeredAlerts.map((alert) => (
              <div
                key={alert._id}
                className="flex items-center justify-between p-4 border border-gray-200 rounded-lg bg-gray-50"
              >
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-bold text-gray-900 uppercase">
                      {alert.cryptoSymbol}
                    </span>
                    <span className="px-2 py-1 bg-gray-200 text-gray-700 rounded text-xs font-medium">
                      {alert.condition} ${alert.targetPrice.toFixed(2)}
                    </span>
                    {alert.currentPrice && (
                      <span className="text-green-600 font-semibold">
                        → ${alert.currentPrice.toFixed(2)}
                      </span>
                    )}
                  </div>
                  <p className="text-sm text-gray-500">
                    Triggered: {formatDate(alert.triggeredAt)}
                  </p>
                </div>
                <button
                  onClick={() => handleDelete(alert._id!)}
                  disabled={deletingAlertId === alert._id}
                  className="p-2 text-red-600 hover:bg-red-100 rounded-lg transition-colors disabled:opacity-50"
                  title="Delete alert"
                >
                  {deletingAlertId === alert._id ? (
                    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-red-600"></div>
                  ) : (
                    <Trash2 className="w-5 h-5" />
                  )}
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

