require('dotenv').config();

module.exports = {
  port: process.env.PORT || 3000,
  jwtSecret: process.env.JWT_SECRET || 'fallback-secret',
  services: {
    products: process.env.PRODUCT_SERVICE_URL,
    orders: process.env.ORDER_SERVICE_URL,
    users: process.env.USER_SERVICE_URL,
    notifications: process.env.NOTIFICATION_SERVICE_URL
  },
  mongodbUri: process.env.MONGODB_URI
};
