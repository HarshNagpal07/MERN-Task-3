#!/bin/bash

# Crypto Monitor Docker Stop Script

echo "🛑 Stopping Crypto Monitor..."

# Stop all services
docker-compose down

# Ask if user wants to remove volumes
read -p "Do you want to remove all data volumes? (y/N): " remove_volumes

if [[ $remove_volumes =~ ^[Yy]$ ]]; then
    echo "🗑️ Removing all data volumes..."
    docker-compose down -v
    echo "✅ All data has been removed."
else
    echo "💾 Data volumes preserved."
fi

# Ask if user wants to remove images
read -p "Do you want to remove Docker images? (y/N): " remove_images

if [[ $remove_images =~ ^[Yy]$ ]]; then
    echo "🗑️ Removing Docker images..."
    docker-compose down --rmi all
    echo "✅ Docker images removed."
fi

echo "✅ Crypto Monitor stopped successfully!"
