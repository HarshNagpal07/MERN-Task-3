# Crypto Monitor Backend

Backend server for the Crypto Monitor application, providing REST API endpoints, WebSocket server for real-time updates, and scheduled tasks for price fetching and alert checking.

## 🚀 Features

- RESTful API for cryptocurrency data and alert management
- WebSocket server for real-time price updates
- Redis caching for optimal performance
- MongoDB for persistent alert storage
- Scheduled tasks using node-cron
- CoinGecko API integration
- TypeScript for type safety
- Comprehensive error handling

## 📋 Prerequisites

- Node.js (v18 or higher)
- MongoDB (v6 or higher)
- Redis (v6 or higher)
- CoinGecko API key (optional, but recommended)

## 🛠️ Installation

```bash
npm install
```

## ⚙️ Configuration

Create a `.env` file in the backend directory:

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

## 🏃 Running the Application

### Development Mode
```bash
npm run dev
```

### Production Mode
```bash
npm run build
npm start
```

## 📁 Project Structure

```
backend/
├── src/
│   ├── config/              # Configuration files
│   │   ├── database.ts      # MongoDB connection
│   │   └── redis.ts         # Redis connection
│   │
│   ├── models/              # MongoDB models
│   │   └── Alert.ts         # Alert model
│   │
│   ├── services/            # Business logic
│   │   ├── coinGeckoService.ts    # CoinGecko API client
│   │   ├── cacheService.ts        # Redis cache operations
│   │   ├── alertService.ts        # Alert management
│   │   ├── websocketService.ts    # WebSocket server
│   │   └── schedulerService.ts    # Cron jobs
│   │
│   ├── controllers/         # Request handlers
│   │   ├── cryptoController.ts    # Crypto endpoints
│   │   └── alertController.ts     # Alert endpoints
│   │
│   ├── routes/              # API routes
│   │   ├── cryptoRoutes.ts
│   │   └── alertRoutes.ts
│   │
│   ├── middleware/          # Express middleware
│   │   └── errorHandler.ts
│   │
│   ├── types/               # TypeScript types
│   │   └── index.ts
│   │
│   ├── app.ts               # Express app setup
│   └── server.ts            # Server entry point
│
├── package.json
├── tsconfig.json
└── .env
```

## 🔌 API Endpoints

### Cryptocurrency Endpoints

#### Get All Cryptocurrencies
```
GET /api/cryptos
```
Returns top 20 cryptocurrencies with current prices and market data.

**Response:**
```json
{
  "success": true,
  "count": 20,
  "data": [
    {
      "id": "bitcoin",
      "symbol": "btc",
      "name": "Bitcoin",
      "current_price": 50000,
      "price_change_percentage_24h": 2.5,
      "market_cap": 950000000000,
      "total_volume": 30000000000,
      "last_updated": "2024-10-14T12:00:00.000Z"
    }
  ]
}
```

#### Get Cryptocurrency by ID
```
GET /api/cryptos/:id
```

#### Refresh Cryptocurrency Data
```
POST /api/cryptos/refresh
```
Manually triggers price update and cache refresh.

### Alert Endpoints

#### Create Alert
```
POST /api/alerts
```
**Request Body:**
```json
{
  "userId": "demo-user-123",
  "cryptoId": "bitcoin",
  "cryptoSymbol": "btc",
  "condition": "above",
  "targetPrice": 55000,
  "isActive": true
}
```

#### Get User Alerts
```
GET /api/alerts/user/:userId?activeOnly=true
```

#### Get Alert by ID
```
GET /api/alerts/:id
```

#### Update Alert
```
PUT /api/alerts/:id
```

#### Delete Alert
```
DELETE /api/alerts/:id
```

#### Get All Active Alerts
```
GET /api/alerts/active
```

### Health Check
```
GET /health
```

## 🔄 Scheduled Tasks

### Price Update Task
- **Frequency:** Every 1 minute
- **Action:** Fetches latest prices from CoinGecko, updates Redis cache, broadcasts via WebSocket

### Alert Check Task
- **Frequency:** Every 30 seconds
- **Action:** Checks all active alerts against current prices, triggers alerts when conditions are met

## 📡 WebSocket Events

### Client → Server
- Connection establishment
- Custom messages (if needed)

### Server → Client

#### CONNECTION_ACK
Sent when client connects successfully.
```json
{
  "type": "CONNECTION_ACK",
  "data": {
    "message": "Connected to Crypto Monitor WebSocket"
  },
  "timestamp": 1697280000000
}
```

#### PRICE_UPDATE
Sent every minute with latest prices.
```json
{
  "type": "PRICE_UPDATE",
  "data": [
    {
      "cryptoId": "bitcoin",
      "symbol": "btc",
      "name": "Bitcoin",
      "price": 50000,
      "priceChange24h": 2.5,
      "timestamp": 1697280000000
    }
  ],
  "timestamp": 1697280000000
}
```

#### ALERT_TRIGGERED
Sent when an alert condition is met.
```json
{
  "type": "ALERT_TRIGGERED",
  "data": {
    "alert": {
      "_id": "...",
      "userId": "demo-user-123",
      "cryptoSymbol": "btc",
      "condition": "above",
      "targetPrice": 55000
    },
    "currentPrice": 55500,
    "message": "BTC price above $55000"
  },
  "timestamp": 1697280000000
}
```

## 🗄️ Database Schema

### Alert Model
```typescript
{
  userId: String,           // User identifier
  cryptoId: String,         // Cryptocurrency ID (e.g., 'bitcoin')
  cryptoSymbol: String,     // Symbol (e.g., 'btc')
  condition: String,        // 'above' | 'below'
  targetPrice: Number,      // Target price in USD
  currentPrice: Number,     // Price when triggered
  isActive: Boolean,        // Alert status
  triggeredAt: Date,        // When alert was triggered
  createdAt: Date,          // Creation timestamp
  updatedAt: Date           // Last update timestamp
}
```

### Indexes
- `userId` - For user alert queries
- `cryptoId` - For cryptocurrency-specific queries
- `isActive` - For active alert filtering
- Compound: `{userId: 1, isActive: 1}`
- Compound: `{cryptoId: 1, isActive: 1}`

## 💾 Redis Cache Structure

### Keys
```
crypto:price:{cryptoId}    # Individual cryptocurrency cache
crypto:all                 # All cryptocurrencies cache
```

### TTL
- Default: 300 seconds (5 minutes)
- Configurable via CACHE_TTL environment variable

### Data Format
```json
{
  "id": "bitcoin",
  "symbol": "btc",
  "name": "Bitcoin",
  "current_price": 50000,
  "price_change_percentage_24h": 2.5,
  "market_cap": 950000000000,
  "total_volume": 30000000000,
  "last_updated": "2024-10-14T12:00:00.000Z"
}
```

## 🐛 Error Handling

All errors return consistent JSON format:
```json
{
  "success": false,
  "message": "Error description",
  "error": "Detailed error message (in development mode)"
}
```

### HTTP Status Codes
- `200` - Success
- `201` - Created
- `400` - Bad Request
- `404` - Not Found
- `500` - Internal Server Error

## 🔒 Security Considerations

- **CORS:** Configured for frontend origin
- **Input Validation:** Joi schema validation
- **Environment Variables:** Sensitive data in .env
- **Error Messages:** Sanitized in production mode

## 📊 Logging

Console logs include emojis for easy identification:
- ✅ Success operations
- ❌ Error operations
- ⚠️ Warning messages
- 🔄 Refresh/update operations
- 🌐 API requests
- 📨 WebSocket messages
- 🔔 Alert notifications
- ⏰ Scheduled task execution

## 🧪 Testing

### Manual Testing

#### Test HTTP Endpoints
```bash
# Get cryptocurrencies
curl http://localhost:5000/api/cryptos

# Create alert
curl -X POST http://localhost:5000/api/alerts \
  -H "Content-Type: application/json" \
  -d '{
    "userId": "test-user",
    "cryptoId": "bitcoin",
    "cryptoSymbol": "btc",
    "condition": "above",
    "targetPrice": 55000,
    "isActive": true
  }'
```

#### Test WebSocket
```bash
# Install wscat
npm install -g wscat

# Connect to WebSocket
wscat -c ws://localhost:8080
```

## 🚀 Performance Optimization

1. **Redis Caching**
   - Reduces API calls by ~90%
   - Sub-millisecond response times
   - Automatic cache refresh

2. **Database Indexing**
   - Optimized query performance
   - Compound indexes for complex queries

3. **Batch Processing**
   - Group operations by cryptocurrency
   - Reduce redundant database queries

4. **Non-blocking Operations**
   - Async/await throughout
   - Promise.all for parallel operations

## 📈 Monitoring

Key metrics to monitor:
- API response times
- Cache hit ratio
- WebSocket connection count
- Alert trigger frequency
- Database query performance
- Redis memory usage

## 🔧 Troubleshooting

### MongoDB Connection Issues
```bash
# Check MongoDB status
sudo systemctl status mongod

# Start MongoDB
sudo systemctl start mongod

# View logs
sudo tail -f /var/log/mongodb/mongod.log
```

### Redis Connection Issues
```bash
# Check Redis status
redis-cli ping

# Start Redis
sudo systemctl start redis

# View logs
sudo tail -f /var/log/redis/redis-server.log
```

### CoinGecko API Issues
- Check API key validity
- Monitor rate limits (50 calls/min on free tier)
- Verify network connectivity
- Check API status: https://status.coingecko.com/

## 📝 Notes

- **User Authentication:** Currently uses static user IDs. Implement proper authentication for production.
- **Rate Limiting:** Add rate limiting middleware for production deployment.
- **Monitoring:** Consider adding APM tools like New Relic or Datadog.
- **Logging:** Implement structured logging with Winston or Bunyan.

## 🤝 Contributing

1. Follow TypeScript best practices
2. Add comments for complex logic
3. Update tests for new features
4. Follow existing code style
5. Update documentation

## 📄 License

This project is for educational purposes.

---

**Made with ❤️ using Node.js, TypeScript, Express, MongoDB, and Redis**

