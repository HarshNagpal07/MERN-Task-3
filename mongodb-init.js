// MongoDB initialization script
db = db.getSiblingDB('crypto-monitor');

// Create collections
db.createCollection('alerts');

// Create indexes for better performance
db.alerts.createIndex({ "userId": 1 });
db.alerts.createIndex({ "cryptoId": 1 });
db.alerts.createIndex({ "isActive": 1 });
db.alerts.createIndex({ "userId": 1, "isActive": 1 });
db.alerts.createIndex({ "cryptoId": 1, "isActive": 1 });

print('MongoDB initialized for Crypto Monitor');
