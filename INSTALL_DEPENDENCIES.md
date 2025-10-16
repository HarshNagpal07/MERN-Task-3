# 📦 Install Required Dependencies

## ⚡ Quick Install Guide for Windows

### Option 1: Using Chocolatey (Recommended)

If you have Chocolatey installed:

```powershell
# Install MongoDB
choco install mongodb

# Install Redis (via Memurai - Redis for Windows)
choco install memurai-developer

# Start services
mongod
redis-server
```

### Option 2: Manual Installation

#### Install MongoDB

1. **Download MongoDB:**
   - Visit: https://www.mongodb.com/try/download/community
   - Select: Windows x64
   - Click: Download

2. **Install MongoDB:**
   - Run the installer
   - Choose "Complete" installation
   - Select "Install MongoDB as a Service"
   - Complete installation

3. **Verify Installation:**
   ```powershell
   mongod --version
   ```

4. **Start MongoDB:**
   ```powershell
   # MongoDB should start automatically as a service
   # Or start manually:
   mongod
   ```

#### Install Redis

1. **Download Redis for Windows:**
   - Visit: https://github.com/microsoftarchive/redis/releases
   - Download: Redis-x64-3.0.504.msi
   - OR use: https://github.com/tporadowski/redis/releases (newer version)

2. **Install Redis:**
   - Run the installer
   - Accept defaults
   - Complete installation

3. **Start Redis:**
   ```powershell
   redis-server
   ```

### Option 3: Using Docker (Easiest!)

If you have Docker Desktop installed:

```powershell
# Start MongoDB
docker run -d -p 27017:27017 --name mongodb mongo:latest

# Start Redis
docker run -d -p 6379:6379 --name redis redis:latest

# Verify they're running
docker ps
```

**Advantages of Docker:**
- ✅ No installation needed
- ✅ Easy to start/stop
- ✅ No conflicts with existing services
- ✅ Easy to remove when done

**Docker Commands:**
```powershell
# Stop services
docker stop mongodb redis

# Start services
docker start mongodb redis

# Remove services
docker rm -f mongodb redis
```

---

## 🔑 Get CoinGecko API Key

1. **Visit:** https://www.coingecko.com/en/api
2. **Click:** "Get Your API Key Now"
3. **Sign Up:** Create free account
4. **Copy API Key** from dashboard
5. **Add to .env:**
   - Open: `H:\Mern Task 3\backend\.env`
   - Find line: `COINGECKO_API_KEY=`
   - Replace with: `COINGECKO_API_KEY=your_actual_key_here`
   - Save file

---

## ✅ Verification Commands

### Check MongoDB
```powershell
# Test connection
mongosh

# Expected output:
# Connecting to: mongodb://127.0.0.1:27017/
# Successfully connected
```

### Check Redis
```powershell
# Test connection
redis-cli ping

# Expected output:
# PONG
```

### Check Ports
```powershell
# Check if services are listening
netstat -ano | findstr "27017 6379"

# Expected output:
# TCP    0.0.0.0:27017    ...    LISTENING
# TCP    0.0.0.0:6379     ...    LISTENING
```

---

## 🚀 Start Application After Installing

Once MongoDB and Redis are installed and running:

### Terminal 1: Backend
```powershell
cd "H:\Mern Task 3\backend"
npm run dev
```

**Wait for:**
```
✅ MongoDB connected successfully
✅ Redis connected successfully
✅ Express server listening on port 5000
✅ WebSocket server started on port 8080
```

### Terminal 2: Frontend
```powershell
cd "H:\Mern Task 3\frontend"
npm run dev
```

**Wait for:**
```
➜  Local:   http://localhost:3000/
```

### Open Browser
Visit: **http://localhost:3000**

---

## 🐛 Common Issues

### "MongoDB service failed to start"
**Solution:**
```powershell
# Create data directory
mkdir C:\data\db

# Start MongoDB manually
mongod --dbpath C:\data\db
```

### "Redis is not recognized"
**Solution:**
```powershell
# Add Redis to PATH or use full path
C:\Program Files\Redis\redis-server.exe
```

### "Port already in use"
**Solution:**
```powershell
# Find process using port
netstat -ano | findstr :27017

# Kill process (replace <PID> with actual PID)
taskkill /PID <PID> /F
```

---

## 💡 Alternative: Use Cloud Services

If installation is difficult, use cloud services:

### MongoDB Atlas (Free Tier)
1. Visit: https://www.mongodb.com/cloud/atlas
2. Create free cluster
3. Get connection string
4. Update `backend/.env`:
   ```
   MONGODB_URI=your_atlas_connection_string
   ```

### Redis Cloud (Free Tier)
1. Visit: https://redis.com/try-free/
2. Create free database
3. Get connection details
4. Update `backend/.env`:
   ```
   REDIS_HOST=your_redis_host
   REDIS_PORT=your_redis_port
   REDIS_PASSWORD=your_redis_password
   ```

---

## ✅ Installation Complete!

Once you see:
- ✅ MongoDB running
- ✅ Redis running
- ✅ Backend server showing all connections successful
- ✅ Frontend running on port 3000
- ✅ Browser showing dashboard

**Your application is ready! 🎉**

---

**Need more help?** Check:
- `CURRENT_STATUS.md` - Current project status
- `SETUP_GUIDE.md` - Detailed setup guide
- `QUICK_START.md` - Quick reference


