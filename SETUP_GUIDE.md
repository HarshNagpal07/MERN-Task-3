# Crypto Monitor - Complete Setup Guide

This guide will walk you through setting up the Crypto Monitor application from scratch.

## 📋 Table of Contents

1. [Prerequisites Installation](#1-prerequisites-installation)
2. [Project Setup](#2-project-setup)
3. [Backend Configuration](#3-backend-configuration)
4. [Frontend Configuration](#4-frontend-configuration)
5. [Running the Application](#5-running-the-application)
6. [Verification](#6-verification)
7. [Troubleshooting](#7-troubleshooting)

---

## 1. Prerequisites Installation

### Node.js Installation

**Windows:**
1. Download from [nodejs.org](https://nodejs.org/)
2. Install the LTS version (v18+)
3. Verify installation:
```bash
node --version
npm --version
```

**Mac:**
```bash
brew install node
```

**Linux:**
```bash
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs
```

### MongoDB Installation

**Windows:**
1. Download from [mongodb.com](https://www.mongodb.com/try/download/community)
2. Install MongoDB Community Edition
3. Add MongoDB to system PATH
4. Start MongoDB:
```bash
mongod
```

**Mac:**
```bash
brew tap mongodb/brew
brew install mongodb-community@6.0
brew services start mongodb-community@6.0
```

**Linux:**
```bash
wget -qO - https://www.mongodb.org/static/pgp/server-6.0.asc | sudo apt-key add -
echo "deb [ arch=amd64,arm64 ] https://repo.mongodb.org/apt/ubuntu focal/mongodb-org/6.0 multiverse" | sudo tee /etc/apt/sources.list.d/mongodb-org-6.0.list
sudo apt-get update
sudo apt-get install -y mongodb-org
sudo systemctl start mongod
sudo systemctl enable mongod
```

**Verify MongoDB:**
```bash
mongosh
# Should connect successfully
```

### Redis Installation

**Windows:**
1. Download from [redis.io/download](https://redis.io/download) or use WSL
2. Or use Redis for Windows: [github.com/microsoftarchive/redis](https://github.com/microsoftarchive/redis/releases)
3. Start Redis:
```bash
redis-server
```

**Mac:**
```bash
brew install redis
brew services start redis
```

**Linux:**
```bash
sudo apt-get update
sudo apt-get install redis-server
sudo systemctl start redis
sudo systemctl enable redis
```

**Verify Redis:**
```bash
redis-cli ping
# Should return: PONG
```

---

## 2. Project Setup

### Clone or Download Project

```bash
# Navigate to your workspace
cd /path/to/your/workspace

# If using Git
git clone <repository-url>
cd crypto-monitor
```

### Install Dependencies

#### Backend
```bash
cd backend
npm install
```

#### Frontend
```bash
cd frontend
npm install
```

---

## 3. Backend Configuration

### Step 1: Get CoinGecko API Key

1. Visit [CoinGecko API](https://www.coingecko.com/en/api)
2. Click "Get Your API Key Now"
3. Sign up for a free account
4. Go to your dashboard
5. Copy your API key

**Note:** The free tier works perfectly for this application. If you don't want to use an API key, the app will work with rate limits.

### Step 2: Create .env File

Create a file named `.env` in the `backend` directory:

```bash
cd backend
# On Windows
type nul > .env
# On Mac/Linux
touch .env
```

### Step 3: Configure Environment Variables

Open `backend/.env` and add:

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
COINGECKO_API_KEY=YOUR_API_KEY_HERE
COINGECKO_BASE_URL=https://api.coingecko.com/api/v3

# WebSocket Configuration
WS_PORT=8080

# Cache Configuration
CACHE_TTL=300
PRICE_UPDATE_INTERVAL=60000
```

**Replace `YOUR_API_KEY_HERE` with your actual CoinGecko API key.**

### Step 4: Verify Backend Setup

Check your directory structure:
```
backend/
├── src/
├── package.json
├── tsconfig.json
└── .env  ← Should be here
```

---

## 4. Frontend Configuration

### Step 1: Create .env File

Create a file named `.env` in the `frontend` directory:

```bash
cd frontend
# On Windows
type nul > .env
# On Mac/Linux
touch .env
```

### Step 2: Configure Environment Variables

Open `frontend/.env` and add:

```env
VITE_API_URL=http://localhost:5000/api
VITE_WS_URL=ws://localhost:8080
```

### Step 3: Verify Frontend Setup

Check your directory structure:
```
frontend/
├── src/
├── package.json
├── vite.config.ts
├── tailwind.config.js
└── .env  ← Should be here
```

---

## 5. Running the Application

### Step 1: Start MongoDB

**Terminal 1:**
```bash
# Windows
mongod

# Mac
brew services start mongodb-community

# Linux
sudo systemctl start mongod
```

**Verify:**
```bash
mongosh
# Should connect without errors
```

### Step 2: Start Redis

**Terminal 2:**
```bash
# Windows
redis-server

# Mac
brew services start redis

# Linux
sudo systemctl start redis
```

**Verify:**
```bash
redis-cli ping
# Should return: PONG
```

### Step 3: Start Backend Server

**Terminal 3:**
```bash
cd backend
npm run dev
```

**Expected Output:**
```
🚀 Starting Crypto Monitor Backend...
✅ MongoDB connected successfully
✅ Redis connected successfully
✅ Express server listening on port 5000
✅ WebSocket server started on port 8080
✅ Price update job scheduled (every 1 minute)
✅ Alert check job scheduled (every 30 seconds)
✅ Crypto Monitor Backend started successfully
```

### Step 4: Start Frontend

**Terminal 4:**
```bash
cd frontend
npm run dev
```

**Expected Output:**
```
  VITE v5.0.10  ready in 500 ms

  ➜  Local:   http://localhost:3000/
  ➜  Network: use --host to expose
  ➜  press h + enter to show help
```

### Step 5: Open Application

Open your browser and navigate to:
```
http://localhost:3000
```

---

## 6. Verification

### Backend Verification

#### Test Health Endpoint
```bash
curl http://localhost:5000/health
```
**Expected Response:**
```json
{
  "success": true,
  "message": "Crypto Monitor API is running",
  "timestamp": "2024-10-14T12:00:00.000Z"
}
```

#### Test Cryptos Endpoint
```bash
curl http://localhost:5000/api/cryptos
```
**Expected Response:** JSON with cryptocurrency data

#### Test WebSocket Connection
```bash
# Install wscat globally
npm install -g wscat

# Connect to WebSocket
wscat -c ws://localhost:8080
```
**Expected Output:**
```json
< {"type":"CONNECTION_ACK","data":{"message":"Connected to Crypto Monitor WebSocket"},"timestamp":1697280000000}
```

### Frontend Verification

#### Check Console
Open browser DevTools (F12) → Console

**Expected Logs:**
```
WebSocket connected
API Request: GET /api/cryptos
```

#### Check Network Tab
DevTools → Network

**Expected Requests:**
- GET /api/cryptos (Status: 200)
- WS connection to ws://localhost:8080 (Status: 101)

#### Visual Verification
- [ ] Dashboard loads with cryptocurrencies
- [ ] Prices are displayed
- [ ] WebSocket status shows "Live" (green)
- [ ] "Set Alert" buttons are visible
- [ ] Navigation tabs work

### Functional Testing

#### Test Price Updates
1. Watch the dashboard for 1 minute
2. Prices should update automatically
3. "Last updated" timestamp should refresh

#### Test Alert Creation
1. Click "Set Alert" on any cryptocurrency
2. Set condition to "above" or "below"
3. Enter a target price
4. Click "Create Alert"
5. Alert should appear in "My Alerts" tab

#### Test Alert Triggering
1. Create an alert close to current price
2. Wait for price to cross threshold (or create with already crossed threshold)
3. Should see:
   - Toast notification
   - Alert in notification panel
   - Alert moved to "Triggered Alerts"

---

## 7. Troubleshooting

### MongoDB Issues

#### Connection Refused
```
Error: connect ECONNREFUSED 127.0.0.1:27017
```
**Solution:**
```bash
# Check if MongoDB is running
mongosh

# If not, start it
# Windows
mongod

# Mac
brew services start mongodb-community

# Linux
sudo systemctl start mongod
```

#### Port Already in Use
```
Error: Address already in use
```
**Solution:**
```bash
# Find process using port 27017
# Windows
netstat -ano | findstr :27017
taskkill /PID <PID> /F

# Mac/Linux
lsof -i :27017
kill -9 <PID>
```

### Redis Issues

#### Cannot Connect
```
Error: Redis connection failed
```
**Solution:**
```bash
# Check if Redis is running
redis-cli ping

# If not, start it
# Windows
redis-server

# Mac
brew services start redis

# Linux
sudo systemctl start redis
```

#### Wrong Password
```
Error: WRONGPASS invalid username-password pair
```
**Solution:**
Update `backend/.env`:
```env
REDIS_PASSWORD=your_redis_password
```

### Backend Issues

#### Port 5000 Already in Use
```
Error: listen EADDRINUSE: address already in use :::5000
```
**Solution:**
```bash
# Find and kill process
# Windows
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# Mac/Linux
lsof -i :5000
kill -9 <PID>

# Or change port in backend/.env
PORT=5001
```

#### Module Not Found
```
Error: Cannot find module 'express'
```
**Solution:**
```bash
cd backend
rm -rf node_modules package-lock.json
npm install
```

#### CoinGecko API Errors
```
Error: 429 Too Many Requests
```
**Solution:**
- Wait a few minutes (rate limit reset)
- Add API key to .env if not already
- Check CoinGecko status: https://status.coingecko.com/

### Frontend Issues

#### Cannot Connect to Backend
```
Error: Failed to fetch cryptocurrencies
```
**Solution:**
1. Verify backend is running: `curl http://localhost:5000/health`
2. Check VITE_API_URL in frontend/.env
3. Check browser console for CORS errors
4. Ensure backend CORS is configured correctly

#### WebSocket Connection Failed
```
Warning: Disconnected from real-time updates
```
**Solution:**
1. Verify backend WebSocket is running
2. Check VITE_WS_URL in frontend/.env
3. Check firewall settings
4. Try: `wscat -c ws://localhost:8080`

#### Blank Page
```
White screen with no errors
```
**Solution:**
1. Check browser console for errors
2. Clear browser cache (Ctrl+Shift+Delete)
3. Rebuild frontend:
```bash
cd frontend
rm -rf node_modules .vite dist
npm install
npm run dev
```

### General Issues

#### TypeScript Errors
```
Error: Type 'X' is not assignable to type 'Y'
```
**Solution:**
```bash
# Backend
cd backend
npm run build

# Frontend
cd frontend
npm run build
```

#### Permission Errors (Linux/Mac)
```
Error: EACCES: permission denied
```
**Solution:**
```bash
sudo chown -R $USER:$USER .
# Or use sudo for the command
```

---

## 🎉 Success!

If you've reached this point and everything is working:

✅ MongoDB is running  
✅ Redis is running  
✅ Backend server is running (HTTP + WebSocket)  
✅ Frontend is running  
✅ Dashboard displays cryptocurrencies  
✅ Prices update in real-time  
✅ Alerts can be created and triggered  

**Congratulations! Your Crypto Monitor application is fully operational!**

---

## 📞 Need Help?

If you encounter issues not covered in this guide:

1. Check the main README.md
2. Check DOCUMENTATION.md for detailed technical info
3. Check backend/README.md and frontend/README.md
4. Review error messages carefully
5. Check browser console and server logs

---

## 🚀 Next Steps

1. **Customize**: Modify UI colors, add more cryptocurrencies
2. **Enhance**: Add user authentication, more alert conditions
3. **Deploy**: Deploy to cloud platforms
4. **Monitor**: Add logging and monitoring tools
5. **Scale**: Implement load balancing, database sharding

---

**Happy Coding! 🎊**

