@echo off
REM Crypto Monitor Docker Startup Script for Windows

echo 🐳 Starting Crypto Monitor with Docker...

REM Check if Docker is running
docker info >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ Docker is not running. Please start Docker Desktop first.
    pause
    exit /b 1
)

REM Check if .env file exists
if not exist .env (
    echo 📝 Creating .env file...
    (
        echo # CoinGecko API Key ^(get from https://www.coingecko.com/en/api^)
        echo COINGECKO_API_KEY=
        echo.
        echo # MongoDB credentials
        echo MONGO_ROOT_USERNAME=admin
        echo MONGO_ROOT_PASSWORD=password123
    ) > .env
    echo ✅ Created .env file. Please add your CoinGecko API key if you have one.
)

REM Ask user for mode
echo Choose deployment mode:
echo 1^) Development ^(with hot reload^)
echo 2^) Production
set /p choice="Enter choice (1 or 2): "

if "%choice%"=="1" (
    echo 🚀 Starting in DEVELOPMENT mode...
    docker-compose -f docker-compose.dev.yml up --build -d
) else if "%choice%"=="2" (
    echo 🚀 Starting in PRODUCTION mode...
    docker-compose up --build -d
) else (
    echo ❌ Invalid choice. Starting in development mode...
    docker-compose -f docker-compose.dev.yml up --build -d
)

REM Wait for services to start
echo ⏳ Waiting for services to start...
timeout /t 10 /nobreak >nul

REM Check if services are running
echo 🔍 Checking service status...

REM Check backend
curl -s http://localhost:5000/health >nul 2>&1
if %errorlevel% equ 0 (
    echo ✅ Backend is running on http://localhost:5000
) else (
    echo ❌ Backend is not responding
)

REM Check frontend
curl -s http://localhost:3000 >nul 2>&1
if %errorlevel% equ 0 (
    echo ✅ Frontend is running on http://localhost:3000
) else (
    echo ❌ Frontend is not responding
)

REM Check MongoDB
docker-compose exec -T mongodb mongosh --eval "db.adminCommand('ping')" >nul 2>&1
if %errorlevel% equ 0 (
    echo ✅ MongoDB is running
) else (
    echo ❌ MongoDB is not responding
)

REM Check Redis
docker-compose exec -T redis redis-cli ping >nul 2>&1
if %errorlevel% equ 0 (
    echo ✅ Redis is running
) else (
    echo ❌ Redis is not responding
)

echo.
echo 🎉 Crypto Monitor is starting up!
echo 📱 Frontend: http://localhost:3000
echo 🔧 Backend API: http://localhost:5000
echo 📊 Health Check: http://localhost:5000/health
echo.
echo 📋 Useful commands:
echo   View logs: docker-compose logs -f
echo   Stop all: docker-compose down
echo   Restart: docker-compose restart
echo.
echo 🌐 Opening application in browser...
timeout /t 2 /nobreak >nul

REM Open browser
start http://localhost:3000

pause
