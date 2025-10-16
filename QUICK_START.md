# Crypto Monitor - Quick Start Guide

Get the Crypto Monitor application up and running in 5 minutes!

## ⚡ Prerequisites

Make sure you have installed:
- ✅ Node.js (v18+)
- ✅ MongoDB (v6+)
- ✅ Redis (v6+)

## 🚀 Quick Setup

### 1. Install Dependencies

```bash
# Backend
cd backend
npm install

# Frontend
cd ../frontend
npm install
```

### 2. Configure Environment

#### Backend (.env)
```bash
cd backend
```

Create `.env` file:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/crypto-monitor
REDIS_HOST=localhost
REDIS_PORT=6379
COINGECKO_API_KEY=your_api_key_here
WS_PORT=8080
CACHE_TTL=300
```

**Get CoinGecko API Key:** [coingecko.com/en/api](https://www.coingecko.com/en/api)

#### Frontend (.env)
```bash
cd frontend
```

Create `.env` file:
```env
VITE_API_URL=http://localhost:5000/api
VITE_WS_URL=ws://localhost:8080
```

### 3. Start Services

#### Terminal 1: MongoDB
```bash
mongod
```

#### Terminal 2: Redis
```bash
redis-server
```

#### Terminal 3: Backend
```bash
cd backend
npm run dev
```

**Wait for:**
```
✅ MongoDB connected successfully
✅ Redis connected successfully
✅ Express server listening on port 5000
✅ WebSocket server started on port 8080
```

#### Terminal 4: Frontend
```bash
cd frontend
npm run dev
```

**Wait for:**
```
➜  Local:   http://localhost:3000/
```

### 4. Open Application

Visit: **http://localhost:3000**

## ✅ Verify It's Working

1. **Dashboard loads** with cryptocurrencies
2. **WebSocket status** shows "Live" (green)
3. **Click "Set Alert"** on any crypto
4. **Create an alert**
5. **Check "My Alerts"** tab

## 🎉 You're Done!

The application is now running with:
- 📊 Real-time cryptocurrency prices
- 🔔 Alert management system
- ⚡ WebSocket updates
- 💾 Redis caching
- 📦 MongoDB storage

## 🆘 Problems?

### MongoDB won't start
```bash
# Check if it's already running
mongosh
```

### Redis won't start
```bash
# Check if it's running
redis-cli ping
```

### Backend won't start
- Check if ports 5000 and 8080 are free
- Verify .env file exists
- Check MongoDB and Redis are running

### Frontend won't connect
- Verify backend is running
- Check browser console for errors
- Verify .env file URLs are correct

## 📚 Next Steps

- Read [README.md](README.md) for full documentation
- See [SETUP_GUIDE.md](SETUP_GUIDE.md) for detailed setup
- Check [DOCUMENTATION.md](DOCUMENTATION.md) for technical details
- Review [VIDEO_SCRIPT.md](VIDEO_SCRIPT.md) for demo video guide

---

**Need more help?** Check SETUP_GUIDE.md for detailed troubleshooting!

