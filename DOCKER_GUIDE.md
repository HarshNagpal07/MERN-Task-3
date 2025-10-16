# 🐳 Docker Guide for Crypto Monitor

This guide shows you how to run the Crypto Monitor application using Docker and Docker Compose.

## 📋 Prerequisites

- **Docker Desktop** (Windows/Mac) or **Docker Engine** (Linux)
- **Docker Compose** (included with Docker Desktop)
- **Git** (to clone the repository)

### Install Docker Desktop
1. Download from: https://www.docker.com/products/docker-desktop/
2. Install and start Docker Desktop
3. Verify installation: `docker --version`

## 🚀 Quick Start

### 1. Clone and Navigate
```bash
git clone <your-repo-url>
cd crypto-monitor
```

### 2. Set Environment Variables
Create a `.env` file in the project root:
```env
# CoinGecko API Key (optional but recommended)
COINGECKO_API_KEY=your_api_key_here

# MongoDB credentials (optional - defaults provided)
MONGO_ROOT_USERNAME=admin
MONGO_ROOT_PASSWORD=password123
```

### 3. Run the Application
```bash
# Production mode
docker-compose up -d

# Development mode (with hot reload)
docker-compose -f docker-compose.dev.yml up -d
```

### 4. Access the Application
- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:5000
- **Health Check**: http://localhost:5000/health

---

## 🏗️ Docker Architecture

### Services Overview
```
┌─────────────────────────────────────────────────────────────┐
│                    Docker Network                           │
│                                                             │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐        │
│  │  Frontend   │  │   Backend   │  │  MongoDB    │        │
│  │  (Nginx)    │  │  (Node.js)  │  │  (Database) │        │
│  │  Port 3000  │  │ Port 5000   │  │ Port 27017  │        │
│  └─────────────┘  └─────────────┘  └─────────────┘        │
│         │                │                │                │
│         └────────────────┼────────────────┘                │
│                          │                                 │
│  ┌─────────────┐         │                                 │
│  │    Redis    │─────────┘                                 │
│  │   (Cache)   │                                           │
│  │ Port 6379   │                                           │
│  └─────────────┘                                           │
└─────────────────────────────────────────────────────────────┘
```

### Container Details

#### **Frontend Container**
- **Image**: Custom React app with Nginx
- **Port**: 3000 → 80
- **Features**: 
  - Static file serving
  - API proxy to backend
  - WebSocket proxy
  - Gzip compression

#### **Backend Container**
- **Image**: Custom Node.js + TypeScript
- **Ports**: 5000 (HTTP), 8080 (WebSocket)
- **Features**:
  - Express API server
  - WebSocket server
  - Scheduled tasks
  - Health checks

#### **MongoDB Container**
- **Image**: mongo:6.0
- **Port**: 27017
- **Features**:
  - Persistent data storage
  - Authentication enabled
  - Indexes created automatically

#### **Redis Container**
- **Image**: redis:7-alpine
- **Port**: 6379
- **Features**:
  - In-memory caching
  - Persistent storage
  - Health monitoring

---

## 🛠️ Docker Commands

### Basic Commands

#### **Start Services**
```bash
# Production mode
docker-compose up -d

# Development mode
docker-compose -f docker-compose.dev.yml up -d

# View logs
docker-compose logs -f

# View specific service logs
docker-compose logs -f backend
```

#### **Stop Services**
```bash
# Stop all services
docker-compose down

# Stop and remove volumes (WARNING: deletes data)
docker-compose down -v

# Stop specific service
docker-compose stop backend
```

#### **Rebuild Services**
```bash
# Rebuild all services
docker-compose build

# Rebuild specific service
docker-compose build backend

# Rebuild and start
docker-compose up --build -d
```

### Development Commands

#### **Development Mode**
```bash
# Start development environment
docker-compose -f docker-compose.dev.yml up -d

# View development logs
docker-compose -f docker-compose.dev.yml logs -f

# Rebuild development images
docker-compose -f docker-compose.dev.yml build
```

#### **Access Containers**
```bash
# Access backend container
docker-compose exec backend sh

# Access frontend container
docker-compose exec frontend sh

# Access MongoDB
docker-compose exec mongodb mongosh

# Access Redis
docker-compose exec redis redis-cli
```

### Monitoring Commands

#### **Check Status**
```bash
# View running containers
docker-compose ps

# View container health
docker-compose ps --format "table {{.Name}}\t{{.Status}}\t{{.Ports}}"

# View resource usage
docker stats
```

#### **Health Checks**
```bash
# Check backend health
curl http://localhost:5000/health

# Check frontend
curl http://localhost:3000

# Check MongoDB
docker-compose exec mongodb mongosh --eval "db.adminCommand('ping')"

# Check Redis
docker-compose exec redis redis-cli ping
```

---

## 🔧 Configuration

### Environment Variables

#### **Backend Environment**
```env
NODE_ENV=production
PORT=5000
MONGODB_URI=mongodb://admin:password123@mongodb:27017/crypto-monitor?authSource=admin
REDIS_HOST=redis
REDIS_PORT=6379
COINGECKO_API_KEY=your_api_key_here
WS_PORT=8080
CACHE_TTL=300
PRICE_UPDATE_INTERVAL=60000
```

#### **MongoDB Environment**
```env
MONGO_INITDB_ROOT_USERNAME=admin
MONGO_INITDB_ROOT_PASSWORD=password123
MONGO_INITDB_DATABASE=crypto-monitor
```

### Port Configuration

| Service | Internal Port | External Port | Purpose |
|---------|---------------|---------------|---------|
| Frontend | 80 | 3000 | Web interface |
| Backend | 5000 | 5000 | API server |
| WebSocket | 8080 | 8080 | Real-time updates |
| MongoDB | 27017 | 27017 | Database |
| Redis | 6379 | 6379 | Cache |

### Volume Configuration

#### **Persistent Data**
```yaml
volumes:
  mongodb_data:    # MongoDB data persistence
  redis_data:      # Redis data persistence
```

#### **Development Volumes**
```yaml
volumes:
  ./backend:/app           # Backend source code
  ./frontend:/app          # Frontend source code
  /app/node_modules        # Exclude node_modules
```

---

## 🚀 Deployment Options

### 1. Local Development
```bash
# Use development compose file
docker-compose -f docker-compose.dev.yml up -d
```

### 2. Production Local
```bash
# Use production compose file
docker-compose up -d
```

### 3. Cloud Deployment

#### **AWS ECS**
```bash
# Build and push images
docker-compose build
docker-compose push

# Deploy to ECS
aws ecs create-cluster --cluster-name crypto-monitor
```

#### **Google Cloud Run**
```bash
# Build and push to GCR
docker-compose build
docker tag crypto-monitor-backend gcr.io/PROJECT_ID/crypto-monitor-backend
docker push gcr.io/PROJECT_ID/crypto-monitor-backend
```

#### **Azure Container Instances**
```bash
# Deploy to Azure
az container create --resource-group myResourceGroup --name crypto-monitor --image your-registry/crypto-monitor
```

---

## 🔍 Troubleshooting

### Common Issues

#### **Port Already in Use**
```bash
# Check what's using the port
netstat -tulpn | grep :3000

# Kill the process
sudo kill -9 <PID>

# Or change ports in docker-compose.yml
```

#### **Container Won't Start**
```bash
# Check logs
docker-compose logs backend

# Check container status
docker-compose ps

# Restart specific service
docker-compose restart backend
```

#### **Database Connection Issues**
```bash
# Check MongoDB logs
docker-compose logs mongodb

# Test MongoDB connection
docker-compose exec mongodb mongosh

# Check network connectivity
docker-compose exec backend ping mongodb
```

#### **Build Failures**
```bash
# Clean build cache
docker system prune -a

# Rebuild without cache
docker-compose build --no-cache

# Check Dockerfile syntax
docker build -t test ./backend
```

### Performance Optimization

#### **Resource Limits**
```yaml
services:
  backend:
    deploy:
      resources:
        limits:
          cpus: '0.5'
          memory: 512M
        reservations:
          cpus: '0.25'
          memory: 256M
```

#### **Health Check Optimization**
```yaml
healthcheck:
  test: ["CMD", "curl", "-f", "http://localhost:5000/health"]
  interval: 30s
  timeout: 10s
  retries: 3
  start_period: 30s
```

---

## 📊 Monitoring and Logs

### View Logs
```bash
# All services
docker-compose logs -f

# Specific service
docker-compose logs -f backend

# Last 100 lines
docker-compose logs --tail=100 backend

# Follow logs with timestamps
docker-compose logs -f -t backend
```

### Monitor Resources
```bash
# Container stats
docker stats

# Specific container
docker stats crypto-monitor-backend

# Resource usage over time
docker stats --format "table {{.Container}}\t{{.CPUPerc}}\t{{.MemUsage}}"
```

### Backup Data
```bash
# Backup MongoDB
docker-compose exec mongodb mongodump --out /backup
docker cp crypto-monitor-mongodb:/backup ./mongodb-backup

# Backup Redis
docker-compose exec redis redis-cli BGSAVE
docker cp crypto-monitor-redis:/data/dump.rdb ./redis-backup.rdb
```

---

## 🎯 Production Checklist

### Security
- [ ] Change default MongoDB credentials
- [ ] Use secrets management for API keys
- [ ] Enable HTTPS/TLS
- [ ] Configure firewall rules
- [ ] Regular security updates

### Performance
- [ ] Set resource limits
- [ ] Configure health checks
- [ ] Enable logging
- [ ] Monitor resource usage
- [ ] Optimize images

### Reliability
- [ ] Configure restart policies
- [ ] Set up monitoring
- [ ] Create backups
- [ ] Test failover scenarios
- [ ] Document procedures

---

## 🎉 Success!

Your Crypto Monitor application is now fully dockerized and ready for deployment!

### Quick Commands Summary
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

### Access Points
- **Application**: http://localhost:3000
- **API**: http://localhost:5000
- **Health**: http://localhost:5000/health

---

**🐳 Happy Dockerizing! 🚀**
