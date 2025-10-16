# Crypto Monitor - Real-Time Cryptocurrency Price Tracking & Alert System

A full-stack application that allows users to monitor cryptocurrency prices in real-time, set alert criteria based on price changes, and receive real-time alerts. The application efficiently handles and refreshes cached data to optimize performance.

## 🚀 Features

### Backend Features
- **API Integration**: Fetches cryptocurrency prices from CoinGecko API
- **Scheduled Tasks**: Automated price fetching and caching at regular intervals
- **Alerting System**: Create and manage price alerts with custom thresholds
- **Real-Time Updates**: WebSocket server for instant notifications
- **Redis Caching**: Efficient data caching for optimal performance
- **Alert Logic**: Intelligent alert checking against current prices

### Frontend Features
- **Dashboard**: Real-time cryptocurrency price display with market data
- **Alert Management**: Create, view, and delete price alerts
- **Real-Time Updates**: WebSocket integration for live price updates
- **Notifications**: Toast notifications and notification panel for triggered alerts
- **Responsive UI**: Modern, beautiful interface built with Tailwind CSS
- **State Management**: Redux Toolkit for efficient state handling

## 🛠️ Tech Stack

### Backend
- **Node.js** - Runtime environment
- **TypeScript** - Type-safe JavaScript
- **Express** - Web framework
- **MongoDB** - Database for storing alerts
- **Redis** - Caching layer for price data
- **WebSocket (ws)** - Real-time communication
- **node-cron** - Scheduled task management
- **Axios** - HTTP client for API calls
- **Joi** - Data validation

### Frontend
- **React** - UI library
- **TypeScript** - Type-safe development
- **Redux Toolkit** - State management
- **Tailwind CSS** - Utility-first styling
- **Vite** - Build tool and dev server
- **React-Toastify** - Toast notifications
- **Lucide React** - Icon library
- **Axios** - API client

### APIs & Services
- **CoinGecko API** - Cryptocurrency price data
- **WebSocket** - Real-time bidirectional communication
- **Redis** - In-memory data caching

## 📋 Prerequisites

Before running this application, make sure you have the following installed:

- **Node.js** (v18 or higher)
- **MongoDB** (v6 or higher)
- **Redis** (v6 or higher)
- **npm** or **yarn** package manager

## 🚀 Installation & Setup

### Option 1: Docker (Recommended) 🐳

**Prerequisites:** Docker Desktop installed

```bash
# Clone the repository
git clone <repository-url>
cd crypto-monitor

# Start with Docker (Windows)
docker-start.bat

# Start with Docker (Linux/Mac)
chmod +x docker-start.sh
./docker-start.sh

# Or manually
docker-compose up -d
```

**Access the application:**
- Frontend: http://localhost:3000
- Backend API: http://localhost:5000
- Health Check: http://localhost:5000/health

### Option 2: Local Development

#### 1. Prerequisites
- Node.js (v18+)
- MongoDB (v6+)
- Redis (v6+)

#### 2. Backend Setup

```bash
cd backend
npm install
```

**Configure Environment Variables**

Create a `.env` file in the `backend` directory:

```env
# Server Configuration
PORT=5000
NODE_ENV=development

# MongoDB Configuration
MONGODB_URI=mongodb://localhost:27017/crypto-monitor

# Redis Configuration
REDIS_HOST=localhost
REDIS_PORT=6379

# CoinGecko API
COINGECKO_API_KEY=your_api_key_here
COINGECKO_BASE_URL=https://api.coingecko.com/api/v3

# WebSocket Configuration
WS_PORT=8080

# Cache Configuration
CACHE_TTL=300
PRICE_UPDATE_INTERVAL=60000
```

**Getting CoinGecko API Key:**
1. Go to [CoinGecko API](https://www.coingecko.com/en/api)
2. Sign up for a free account
3. Get your API key from the dashboard
4. Add it to the `.env` file

#### 3. Start Services

**Start MongoDB:**
```bash
# On Windows
mongod

# On Mac/Linux
sudo systemctl start mongod
```

**Start Redis:**
```bash
# On Windows (using WSL or Windows Redis)
redis-server

# On Mac
brew services start redis

# On Linux
sudo systemctl start redis
```

**Run Backend:**
```bash
npm run dev
```

#### 4. Frontend Setup

```bash
cd frontend
npm install
```

**Configure Environment Variables**

Create a `.env` file in the `frontend` directory:

```env
VITE_API_URL=http://localhost:5000/api
VITE_WS_URL=ws://localhost:8080
```

**Run Frontend:**
```bash
npm run dev
```

**Access the application:**
- Frontend: http://localhost:3000
- Backend API: http://localhost:5000

## 🎯 How to Use

### 1. View Cryptocurrency Dashboard
- Open `http://localhost:3000` in your browser
- The dashboard displays the top 20 cryptocurrencies by market cap
- Prices update automatically every minute via WebSocket

### 2. Create Price Alerts
- Click "Set Alert" on any cryptocurrency card
- Choose condition: "Above" or "Below"
- Enter target price
- Click "Create Alert"

### 3. Manage Alerts
- Click "My Alerts" tab in the navigation
- View active alerts and triggered alerts
- Delete alerts you no longer need

### 4. Receive Notifications
- When an alert is triggered, you'll receive:
  - A toast notification in the top-right corner
  - An entry in the notification panel
  - The alert will be moved to "Triggered Alerts"

## 📁 Project Structure

```
crypto-monitor/
├── backend/
│   ├── src/
│   │   ├── config/          # Database & Redis configuration
│   │   ├── models/          # MongoDB models
│   │   ├── services/        # Business logic services
│   │   ├── controllers/     # Route controllers
│   │   ├── routes/          # API routes
│   │   ├── middleware/      # Express middleware
│   │   ├── types/           # TypeScript type definitions
│   │   ├── app.ts           # Express app setup
│   │   └── server.ts        # Server entry point
│   ├── package.json
│   └── tsconfig.json
│
├── frontend/
│   ├── src/
│   │   ├── components/      # React components
│   │   ├── store/           # Redux store & slices
│   │   ├── services/        # API & WebSocket services
│   │   ├── hooks/           # Custom React hooks
│   │   ├── types/           # TypeScript type definitions
│   │   ├── App.tsx          # Main App component
│   │   ├── main.tsx         # React entry point
│   │   └── index.css        # Global styles
│   ├── package.json
│   ├── vite.config.ts
│   └── tailwind.config.js
│
└── README.md
```

## 🔄 Application Flow

### Price Update Flow
1. **Scheduled Task** (every 1 minute):
   - Fetches top 20 cryptocurrencies from CoinGecko API
   - Updates Redis cache with fresh data
   - Broadcasts price updates via WebSocket

2. **Cache Strategy**:
   - First request: Fetch from API → Cache in Redis
   - Subsequent requests: Serve from Redis cache
   - Cache TTL: 5 minutes (configurable)

3. **Real-Time Updates**:
   - WebSocket broadcasts price updates to all connected clients
   - Frontend Redux store updates automatically
   - UI reflects changes without page refresh

### Alert Flow
1. **Create Alert**:
   - User creates alert via UI
   - Alert saved to MongoDB
   - Alert marked as active

2. **Check Alerts** (every 30 seconds):
   - Scheduler fetches all active alerts
   - Compares current prices with alert criteria
   - Triggers matching alerts

3. **Trigger Alert**:
   - Alert marked as inactive
   - Notification sent via WebSocket
   - Frontend displays toast notification
   - Alert moved to "Triggered" section

### WebSocket Communication
```
Client                    Server
  |                         |
  |-------- Connect ------->|
  |<--- CONNECTION_ACK -----|
  |                         |
  |<---- PRICE_UPDATE ------|  (Every minute)
  |                         |
  |<-- ALERT_TRIGGERED -----|  (When alert triggers)
  |                         |
```

## 🐛 Troubleshooting

### MongoDB Connection Issues
```bash
# Check if MongoDB is running
mongosh

# If not running, start it:
sudo systemctl start mongod
```

### Redis Connection Issues
```bash
# Check if Redis is running
redis-cli ping
# Should return: PONG

# If not running, start it:
sudo systemctl start redis
```

### CoinGecko API Issues
- **Rate Limiting**: Free tier has rate limits. The app handles this gracefully.
- **No API Key**: The app can work without an API key with reduced rate limits.
- **Alternative**: If CoinGecko fails, you can modify the code to use another API.

### WebSocket Connection Issues
- Ensure backend is running on port 8080
- Check firewall settings
- Verify WS_PORT in backend `.env` matches VITE_WS_URL in frontend `.env`

### Port Already in Use
```bash
# Find process using port
lsof -i :5000  # Backend
lsof -i :3000  # Frontend
lsof -i :8080  # WebSocket

# Kill the process
kill -9 <PID>
```

## 🔒 Environment Variables

### Backend (.env)
| Variable | Description | Default |
|----------|-------------|---------|
| PORT | HTTP server port | 5000 |
| MONGODB_URI | MongoDB connection string | mongodb://localhost:27017/crypto-monitor |
| REDIS_HOST | Redis host | localhost |
| REDIS_PORT | Redis port | 6379 |
| COINGECKO_API_KEY | CoinGecko API key | (optional) |
| WS_PORT | WebSocket server port | 8080 |
| CACHE_TTL | Cache time-to-live (seconds) | 300 |

### Frontend (.env)
| Variable | Description | Default |
|----------|-------------|---------|
| VITE_API_URL | Backend API URL | http://localhost:5000/api |
| VITE_WS_URL | WebSocket URL | ws://localhost:8080 |

## 📊 API Endpoints

### Cryptocurrency Endpoints
- `GET /api/cryptos` - Get all cryptocurrencies
- `GET /api/cryptos/:id` - Get cryptocurrency by ID
- `POST /api/cryptos/refresh` - Manually refresh prices

### Alert Endpoints
- `GET /api/alerts/user/:userId` - Get user alerts
- `GET /api/alerts/:id` - Get alert by ID
- `GET /api/alerts/active` - Get all active alerts
- `POST /api/alerts` - Create new alert
- `PUT /api/alerts/:id` - Update alert
- `DELETE /api/alerts/:id` - Delete alert

### Health Check
- `GET /health` - Server health check

## 🎨 UI Features

- **Responsive Design**: Works on desktop, tablet, and mobile
- **Real-Time Updates**: Live price updates without refresh
- **Toast Notifications**: Non-intrusive alert notifications
- **Loading States**: Visual feedback for async operations
- **Error Handling**: User-friendly error messages
- **Modern UI**: Clean, professional design with Tailwind CSS

## 🧪 Testing the Application

1. **Start all services**:
   - MongoDB
   - Redis
   - Backend server
   - Frontend dev server

2. **Test cryptocurrency display**:
   - Open frontend
   - Verify cryptocurrencies load
   - Check real-time price updates

3. **Test alert creation**:
   - Click "Set Alert" on a crypto
   - Create an alert with a threshold
   - Verify alert appears in "My Alerts"

4. **Test alert triggering**:
   - Create an alert close to current price
   - Wait for price to cross threshold
   - Verify notification appears

5. **Test WebSocket**:
   - Open browser console
   - Check for WebSocket connection messages
   - Verify live updates without refresh

## 🚀 Performance Optimizations

1. **Redis Caching**:
   - Reduces API calls to CoinGecko
   - Faster response times
   - Configurable TTL

2. **WebSocket**:
   - Real-time updates without polling
   - Reduced server load
   - Better user experience

3. **Scheduled Tasks**:
   - Efficient batch processing
   - Predictable resource usage
   - Configurable intervals

4. **Redux State Management**:
   - Efficient state updates
   - Prevents unnecessary re-renders
   - Optimized selectors

## 📝 Additional Notes

- **User Authentication**: This demo uses a static user ID. In production, implement proper authentication.
- **Scalability**: The architecture supports horizontal scaling with load balancers.
- **Security**: Add rate limiting, input validation, and CORS configuration for production.
- **Monitoring**: Consider adding logging and monitoring tools for production deployment.

## 🤝 Contributing

This is a demonstration project for a MERN stack task. Feel free to fork and modify as needed.

## 📄 License

This project is created for educational and demonstration purposes.

## 🙏 Acknowledgments

- **CoinGecko** - For providing the cryptocurrency data API
- **Node.js Community** - For excellent libraries and tools
- **React Community** - For the amazing frontend ecosystem

---

**Made with ❤️ using Node.js, React, TypeScript, Redis, MongoDB, and WebSocket**

