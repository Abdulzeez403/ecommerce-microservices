const { Queue } = require('bullmq');

const notificationQueue = new Queue('notification-queue', {
  connection: {
    url: process.env.REDIS_URL
  }
});

module.exports = notificationQueue;
