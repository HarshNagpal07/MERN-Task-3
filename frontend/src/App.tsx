import React, { useState } from 'react';
import { CryptoDashboard } from './components/CryptoDashboard';
import { AlertList } from './components/AlertList';
import { AlertForm } from './components/AlertForm';
import { NotificationPanel } from './components/NotificationPanel';
import { useWebSocket } from './hooks/useWebSocket';
import { CryptoCurrency } from './types';
import { TrendingUp } from 'lucide-react';

/**
 * Main App Component
 * Root component that manages the application layout and state
 */

// For demo purposes, we use a static user ID
// In production, this would come from authentication
const DEMO_USER_ID = 'demo-user-123';

function App() {
  const [showAlertForm, setShowAlertForm] = useState(false);
  const [selectedCrypto, setSelectedCrypto] = useState<CryptoCurrency | undefined>();
  const [activeTab, setActiveTab] = useState<'dashboard' | 'alerts'>('dashboard');

  // Initialize WebSocket connection
  const { isConnected } = useWebSocket();

  const handleSelectForAlert = (crypto: CryptoCurrency) => {
    setSelectedCrypto(crypto);
    setShowAlertForm(true);
  };

  const handleCloseAlertForm = () => {
    setShowAlertForm(false);
    setSelectedCrypto(undefined);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="bg-gradient-to-br from-primary-500 to-purple-600 p-2 rounded-lg">
                <TrendingUp className="w-8 h-8 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Crypto Monitor</h1>
                <p className="text-sm text-gray-600">Real-time cryptocurrency tracking</p>
              </div>
            </div>

            {/* Navigation Tabs */}
            <nav className="flex gap-2">
              <button
                onClick={() => setActiveTab('dashboard')}
                className={`px-6 py-2 font-medium rounded-lg transition-colors ${
                  activeTab === 'dashboard'
                    ? 'bg-primary-600 text-white'
                    : 'text-gray-700 hover:bg-gray-100'
                }`}
              >
                Dashboard
              </button>
              <button
                onClick={() => setActiveTab('alerts')}
                className={`px-6 py-2 font-medium rounded-lg transition-colors ${
                  activeTab === 'alerts'
                    ? 'bg-primary-600 text-white'
                    : 'text-gray-700 hover:bg-gray-100'
                }`}
              >
                My Alerts
              </button>
            </nav>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <div className="space-y-6">
          {/* Notification Panel */}
          <NotificationPanel />

          {/* Content based on active tab */}
          {activeTab === 'dashboard' ? (
            <CryptoDashboard
              onSelectForAlert={handleSelectForAlert}
              isWebSocketConnected={isConnected}
            />
          ) : (
            <AlertList userId={DEMO_USER_ID} />
          )}
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 mt-12">
        <div className="container mx-auto px-4 py-6">
          <div className="text-center text-sm text-gray-600">
            <p>
              Crypto Monitor - Real-time cryptocurrency price tracking with alerts
            </p>
            <p className="mt-2">
              Powered by CoinGecko API • WebSocket Real-time Updates • Redis Caching
            </p>
          </div>
        </div>
      </footer>

      {/* Alert Form Modal */}
      {showAlertForm && (
        <AlertForm
          selectedCrypto={selectedCrypto}
          onClose={handleCloseAlertForm}
          userId={DEMO_USER_ID}
        />
      )}
    </div>
  );
}

export default App;

