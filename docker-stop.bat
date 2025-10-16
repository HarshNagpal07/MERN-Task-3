@echo off
REM Crypto Monitor Docker Stop Script for Windows

echo 🛑 Stopping Crypto Monitor...

REM Stop all services
docker-compose down

REM Ask if user wants to remove volumes
set /p remove_volumes="Do you want to remove all data volumes? (y/N): "

if /i "%remove_volumes%"=="y" (
    echo 🗑️ Removing all data volumes...
    docker-compose down -v
    echo ✅ All data has been removed.
) else (
    echo 💾 Data volumes preserved.
)

REM Ask if user wants to remove images
set /p remove_images="Do you want to remove Docker images? (y/N): "

if /i "%remove_images%"=="y" (
    echo 🗑️ Removing Docker images...
    docker-compose down --rmi all
    echo ✅ Docker images removed.
)

echo ✅ Crypto Monitor stopped successfully!
pause
