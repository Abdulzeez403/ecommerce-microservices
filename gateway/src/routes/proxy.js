const express = require('express');
const proxy = require('express-http-proxy');
const config = require('../config');
const authenticate = require('../middleware/auth');

const router = express.Router();

// Helper to add user ID to proxy request headers
const proxyOptions = {
  proxyReqOptDecorator: (proxyReqOpts, srcReq) => {
    if (srcReq.user) {
      proxyReqOpts.headers['x-user-id'] = srcReq.user.id;
    }
    return proxyReqOpts;
  }
};

// Public routes
router.use('/products', proxy(config.services.products));
router.use('/auth', proxy(config.services.users));

// Protected routes
router.use('/orders', authenticate, proxy(config.services.orders, proxyOptions));
router.use('/users', authenticate, proxy(config.services.users, proxyOptions));
router.use('/notifications', authenticate, proxy(config.services.notifications, proxyOptions));

module.exports = router;
