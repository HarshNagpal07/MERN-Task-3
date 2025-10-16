# 🐳 Docker Quick Start Guide

## ⚡ **Get Running in 5 Minutes!**

### **Step 1: Install Docker Desktop**
1. Download from: https://www.docker.com/products/docker-desktop/
2. Install and start Docker Desktop
3. Verify: `docker --version`

### **Step 2: Start the Application**

#### **Windows:**
```cmd
# Double-click this file:
docker-start.bat

# Or run in terminal:
docker-compose up -d
```

#### **Linux/Mac:**
```bash
# Make executable and run:
chmod +x docker-start.sh
./docker-start.sh

# Or run manually:
docker-compose up -d
```

### **Step 3: Access the Application**
- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:5000
- **Health Check**: http://localhost:5000/health

---

## 🎯 **What's Included**

### **Services:**
- ✅ **Frontend** (React + Nginx) - Port 3000
- ✅ **Backend** (Node.js + TypeScript) - Port 5000 + 8080
- ✅ **MongoDB** (Database) - Port 27017
- ✅ **Redis** (Cache) - Port 6379

### **Features:**
- ✅ **Real-time cryptocurrency prices**
- ✅ **Price alerts with notifications**
- ✅ **WebSocket live updates**
- ✅ **Professional UI with Tailwind CSS**
- ✅ **Health checks and monitoring**
- ✅ **Persistent data storage**

---

## 📋 **Docker Commands**

### **Basic Commands:**
```bash
# Start everything
docker-compose up -d

# View logs
docker-compose logs -f

# Stop everything
docker-compose down

# Rebuild and start
docker-compose up --build -d
```

### **Development Mode:**
```bash
# Start with hot reload
docker-compose -f docker-compose.dev.yml up -d

# View development logs
docker-compose -f docker-compose.dev.yml logs -f
```

### **Database Access:**
```bash
# Access MongoDB
docker-compose exec mongodb mongosh

# Access Redis
docker-compose exec redis redis-cli
```

---

## 🎉 **That's It!**

Your Crypto Monitor application is now running with Docker!

### **Test the Application:**
1. Open http://localhost:3000
2. View cryptocurrency dashboard
3. Click "Set Alert" on any crypto
4. Create an alert
5. Go to "My Alerts" tab
6. Watch for real-time updates!

---

## 🆘 **Need Help?**

### **Application Not Loading?**
```bash
# Check if containers are running
docker-compose ps

# Check logs
docker-compose logs -f

# Restart everything
docker-compose restart
```

### **Port Already in Use?**
```bash
# Stop all containers
docker-compose down

# Check what's using ports
netstat -tulpn | grep :3000
netstat -tulpn | grep :5000
```

### **Want to Start Fresh?**
```bash
# Stop and remove everything
docker-compose down -v

# Remove images
docker-compose down --rmi all

# Start again
docker-compose up -d
```

---

## 🎊 **Success!**

**Your Crypto Monitor is now fully dockerized and ready to use!**

**Open http://localhost:3000 and start creating alerts! 🚀**
