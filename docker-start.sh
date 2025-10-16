#!/bin/bash

# Crypto Monitor Docker Startup Script

echo "🐳 Starting Crypto Monitor with Docker..."

# Check if Docker is running
if ! docker info > /dev/null 2>&1; then
    echo "❌ Docker is not running. Please start Docker Desktop first."
    exit 1
fi

# Check if .env file exists
if [ ! -f .env ]; then
    echo "📝 Creating .env file..."
    cat > .env << EOF
# CoinGecko API Key (get from https://www.coingecko.com/en/api)
COINGECKO_API_KEY=

# MongoDB credentials
MONGO_ROOT_USERNAME=admin
MONGO_ROOT_PASSWORD=password123
EOF
    echo "✅ Created .env file. Please add your CoinGecko API key if you have one."
fi

# Ask user for mode
echo "Choose deployment mode:"
echo "1) Development (with hot reload)"
echo "2) Production"
read -p "Enter choice (1 or 2): " choice

case $choice in
    1)
        echo "🚀 Starting in DEVELOPMENT mode..."
        docker-compose -f docker-compose.dev.yml up --build -d
        ;;
    2)
        echo "🚀 Starting in PRODUCTION mode..."
        docker-compose up --build -d
        ;;
    *)
        echo "❌ Invalid choice. Starting in development mode..."
        docker-compose -f docker-compose.dev.yml up --build -d
        ;;
esac

# Wait for services to start
echo "⏳ Waiting for services to start..."
sleep 10

# Check if services are running
echo "🔍 Checking service status..."

# Check backend
if curl -s http://localhost:5000/health > /dev/null; then
    echo "✅ Backend is running on http://localhost:5000"
else
    echo "❌ Backend is not responding"
fi

# Check frontend
if curl -s http://localhost:3000 > /dev/null; then
    echo "✅ Frontend is running on http://localhost:3000"
else
    echo "❌ Frontend is not responding"
fi

# Check MongoDB
if docker-compose exec -T mongodb mongosh --eval "db.adminCommand('ping')" > /dev/null 2>&1; then
    echo "✅ MongoDB is running"
else
    echo "❌ MongoDB is not responding"
fi

# Check Redis
if docker-compose exec -T redis redis-cli ping > /dev/null 2>&1; then
    echo "✅ Redis is running"
else
    echo "❌ Redis is not responding"
fi

echo ""
echo "🎉 Crypto Monitor is starting up!"
echo "📱 Frontend: http://localhost:3000"
echo "🔧 Backend API: http://localhost:5000"
echo "📊 Health Check: http://localhost:5000/health"
echo ""
echo "📋 Useful commands:"
echo "  View logs: docker-compose logs -f"
echo "  Stop all: docker-compose down"
echo "  Restart: docker-compose restart"
echo ""
echo "🌐 Opening application in browser..."
sleep 2

# Open browser (works on Windows, Mac, and Linux)
if command -v start > /dev/null; then
    start http://localhost:3000
elif command -v open > /dev/null; then
    open http://localhost:3000
elif command -v xdg-open > /dev/null; then
    xdg-open http://localhost:3000
else
    echo "Please open http://localhost:3000 in your browser"
fi
