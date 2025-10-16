# Crypto Monitor Frontend

React-based frontend application for real-time cryptocurrency price monitoring and alert management.

## 🚀 Features

- **Real-Time Dashboard**: Live cryptocurrency prices updated via WebSocket
- **Alert Management**: Create, view, and delete price alerts
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile
- **Modern UI**: Beautiful interface built with Tailwind CSS
- **State Management**: Efficient state handling with Redux Toolkit
- **Toast Notifications**: Real-time alert notifications
- **Type Safety**: Full TypeScript implementation

## 📋 Prerequisites

- Node.js (v18 or higher)
- npm or yarn
- Backend server running (see backend README)

## 🛠️ Installation

```bash
npm install
```

## ⚙️ Configuration

Create a `.env` file in the frontend directory:

```env
VITE_API_URL=http://localhost:5000/api
VITE_WS_URL=ws://localhost:8080
```

## 🏃 Running the Application

### Development Mode
```bash
npm run dev
```
Application will be available at `http://localhost:3000`

### Production Build
```bash
npm run build
npm run preview
```

## 📁 Project Structure

```
frontend/
├── src/
│   ├── components/              # React components
│   │   ├── CryptoCard.tsx      # Individual crypto display
│   │   ├── CryptoDashboard.tsx # Main dashboard
│   │   ├── AlertForm.tsx       # Alert creation form
│   │   ├── AlertList.tsx       # Alert management
│   │   └── NotificationPanel.tsx # Notification history
│   │
│   ├── store/                   # Redux state management
│   │   ├── index.ts            # Store configuration
│   │   ├── hooks.ts            # Typed hooks
│   │   └── slices/             # Redux slices
│   │       ├── cryptoSlice.ts
│   │       ├── alertSlice.ts
│   │       └── notificationSlice.ts
│   │
│   ├── services/                # External services
│   │   ├── api.ts              # HTTP API client
│   │   └── websocket.ts        # WebSocket client
│   │
│   ├── hooks/                   # Custom React hooks
│   │   └── useWebSocket.ts     # WebSocket hook
│   │
│   ├── types/                   # TypeScript types
│   │   └── index.ts
│   │
│   ├── App.tsx                  # Main App component
│   ├── main.tsx                 # React entry point
│   └── index.css                # Global styles
│
├── public/                      # Static assets
├── index.html                   # HTML template
├── package.json
├── vite.config.ts               # Vite configuration
├── tailwind.config.js           # Tailwind CSS config
├── tsconfig.json                # TypeScript config
└── .env                         # Environment variables
```

## 🎨 Components

### CryptoDashboard
Main dashboard component displaying all cryptocurrencies.

**Features:**
- Grid layout for crypto cards
- Real-time price updates
- WebSocket connection status
- Manual refresh button
- Last updated timestamp

### CryptoCard
Individual cryptocurrency display card.

**Features:**
- Cryptocurrency name and symbol
- Current price
- 24h price change with trend indicator
- Market cap and volume
- "Set Alert" button

### AlertForm
Modal form for creating new alerts.

**Features:**
- Cryptocurrency selection dropdown
- Condition selector (Above/Below)
- Target price input
- Current price display
- Alert preview

### AlertList
Alert management interface.

**Features:**
- Active alerts section
- Triggered alerts section
- Delete functionality
- Alert details display
- Timestamp information

### NotificationPanel
Displays recent alert notifications.

**Features:**
- List of recent notifications
- Clear all functionality
- Individual notification dismissal
- Time-based sorting

## 🔄 State Management

### Redux Store Structure

```typescript
{
  crypto: {
    cryptos: CryptoCurrency[],
    loading: boolean,
    error: string | null,
    lastUpdated: number | null
  },
  
  alert: {
    alerts: Alert[],
    loading: boolean,
    error: string | null,
    creatingAlert: boolean,
    deletingAlertId: string | null
  },
  
  notification: {
    notifications: AlertNotification[],
    maxNotifications: number
  }
}
```

### Actions

#### Crypto Actions
- `fetchCryptos()` - Fetch all cryptocurrencies
- `refreshCryptos()` - Manually refresh prices
- `updatePrices()` - Update from WebSocket

#### Alert Actions
- `fetchUserAlerts(userId)` - Get user alerts
- `createAlert(alertData)` - Create new alert
- `deleteAlert(alertId)` - Delete alert
- `updateAlert(id, updates)` - Update alert
- `alertTriggered(alert)` - Mark alert as triggered

#### Notification Actions
- `addNotification(notification)` - Add notification
- `removeNotification(id)` - Remove notification
- `clearNotifications()` - Clear all notifications

## 🔌 API Integration

### HTTP API Client (apiService)

```typescript
// Get cryptocurrencies
const cryptos = await apiService.getCryptos()

// Create alert
const alert = await apiService.createAlert({
  userId: 'user-123',
  cryptoId: 'bitcoin',
  cryptoSymbol: 'btc',
  condition: 'above',
  targetPrice: 50000,
  isActive: true
})

// Delete alert
await apiService.deleteAlert(alertId)
```

### WebSocket Client

```typescript
// Connect
websocketService.connect()

// Subscribe to price updates
const unsubscribe = websocketService.onPriceUpdate((updates) => {
  // Handle price updates
})

// Subscribe to alerts
websocketService.onAlertTriggered((notification) => {
  // Handle alert notification
})

// Disconnect
websocketService.disconnect()
```

## 🎨 Styling

### Tailwind CSS

The application uses Tailwind CSS for styling with a custom theme:

```javascript
// tailwind.config.js
theme: {
  extend: {
    colors: {
      primary: {
        50: '#f0f9ff',
        // ... up to 900
      }
    }
  }
}
```

### Custom Classes
- Responsive grid layouts
- Hover effects and transitions
- Loading spinners
- Toast notifications
- Modal overlays

## 📱 Responsive Design

The application is fully responsive with breakpoints:
- **Mobile**: < 640px
- **Tablet**: 640px - 1024px
- **Desktop**: > 1024px

## 🔔 Notifications

### Toast Notifications
- Success messages (green)
- Error messages (red)
- Info messages (blue)
- Warning messages (yellow)

### Alert Notifications
- Real-time alerts via WebSocket
- Toast popup on trigger
- Notification panel history
- Auto-dismiss after 5 seconds

## ⚡ Performance Optimizations

1. **React.memo**: Memoize components to prevent unnecessary re-renders
2. **Redux Selectors**: Memoized selectors for efficient state access
3. **Lazy Loading**: Code splitting for route-based components
4. **Debouncing**: Debounce user inputs to reduce API calls
5. **Virtual DOM**: React's virtual DOM for efficient updates

## 🎯 Custom Hooks

### useWebSocket
Manages WebSocket connection and event subscriptions.

```typescript
const { isConnected } = useWebSocket()
```

**Features:**
- Automatic connection on mount
- Event subscription management
- Cleanup on unmount
- Redux integration

### useAppDispatch & useAppSelector
Typed Redux hooks for type-safe state access.

```typescript
const dispatch = useAppDispatch()
const cryptos = useAppSelector(state => state.crypto.cryptos)
```

## 🧪 Testing

### Manual Testing Checklist

#### Dashboard
- [ ] Cryptocurrencies load correctly
- [ ] Prices update in real-time
- [ ] WebSocket connection status displays
- [ ] Refresh button works
- [ ] Last updated time shows
- [ ] Responsive layout works

#### Alerts
- [ ] Alert form opens
- [ ] Cryptocurrency can be selected
- [ ] Condition can be changed
- [ ] Target price can be entered
- [ ] Alert creates successfully
- [ ] Alerts display in list
- [ ] Alerts can be deleted

#### Notifications
- [ ] Toast notifications appear
- [ ] Notifications show in panel
- [ ] Notifications can be dismissed
- [ ] Clear all works

#### Real-time Features
- [ ] Prices update without refresh
- [ ] Alerts trigger correctly
- [ ] Toast appears on alert
- [ ] WebSocket reconnects on disconnect

## 🐛 Troubleshooting

### Backend Connection Issues
```
Error: Failed to fetch cryptocurrencies
```
**Solution:** Ensure backend is running on `http://localhost:5000`

### WebSocket Connection Issues
```
Warning: Disconnected from real-time updates
```
**Solution:** 
1. Check backend WebSocket server is running
2. Verify WS_PORT in backend matches VITE_WS_URL
3. Check firewall settings

### API Request Failures
```
Error: Failed to create alert
```
**Solution:**
1. Check network connectivity
2. Verify backend API is accessible
3. Check browser console for detailed errors
4. Ensure request data is valid

### Build Errors
```
Error: Module not found
```
**Solution:**
```bash
# Clear node_modules and reinstall
rm -rf node_modules
npm install
```

## 🎨 UI/UX Features

### Visual Feedback
- Loading spinners for async operations
- Disabled states for buttons
- Hover effects on interactive elements
- Smooth transitions and animations

### User Experience
- Confirmation dialogs for destructive actions
- Clear error messages
- Success feedback
- Intuitive navigation
- Keyboard accessibility

### Color Coding
- **Green**: Price increases, successful operations
- **Red**: Price decreases, errors, destructive actions
- **Blue**: Information, primary actions
- **Gray**: Neutral elements, disabled states

## 📊 Data Flow

### Initial Load
```
App Mount
  → Redux Store Initialized
  → fetchCryptos() dispatched
  → API Request
  → Redux State Updated
  → UI Renders
  → WebSocket Connects
```

### Real-time Update
```
WebSocket Message Received
  → Message Parsed
  → Type Checked (PRICE_UPDATE | ALERT_TRIGGERED)
  → Redux Action Dispatched
  → State Updated
  → Components Re-render
```

### User Action (Create Alert)
```
User Submits Form
  → Validation
  → dispatch(createAlert())
  → API Request
  → Response Received
  → Redux State Updated
  → Toast Notification
  → Form Closes
  → Alert List Updates
```

## 🔐 Security Considerations

1. **Environment Variables**: API URLs in .env, not hardcoded
2. **Input Validation**: Client-side validation before API calls
3. **XSS Prevention**: React's built-in XSS protection
4. **CSRF**: Not applicable (no cookies/sessions)
5. **API Security**: Relies on backend security measures

## 📈 Performance Metrics

Target metrics:
- **First Contentful Paint**: < 1.5s
- **Time to Interactive**: < 3s
- **Largest Contentful Paint**: < 2.5s
- **Cumulative Layout Shift**: < 0.1

Optimization techniques:
- Code splitting
- Asset optimization
- Lazy loading
- Memoization
- Efficient re-renders

## 🚀 Deployment

### Build for Production
```bash
npm run build
```

Build output in `dist/` directory.

### Preview Production Build
```bash
npm run preview
```

### Deploy to Hosting
The built files can be deployed to:
- Vercel
- Netlify
- GitHub Pages
- AWS S3 + CloudFront
- Any static hosting service

## 🔧 Configuration

### Vite Config
```typescript
// vite.config.ts
{
  plugins: [react()],
  server: {
    port: 3000,
    proxy: {
      '/api': 'http://localhost:5000'
    }
  }
}
```

### TypeScript Config
```json
// tsconfig.json
{
  "compilerOptions": {
    "strict": true,
    "jsx": "react-jsx",
    "module": "ESNext",
    "target": "ES2020"
  }
}
```

## 📝 Notes

- **Demo User ID**: Currently uses static user ID (`demo-user-123`)
- **Production Ready**: Implement authentication for production
- **Browser Support**: Modern browsers (ES2020+)
- **Mobile First**: Designed mobile-first, enhanced for desktop

## 🤝 Contributing

1. Follow React best practices
2. Use TypeScript for type safety
3. Follow existing component structure
4. Update tests for new features
5. Follow Tailwind CSS conventions

## 📄 License

This project is for educational purposes.

---

**Made with ❤️ using React, TypeScript, Redux Toolkit, and Tailwind CSS**

