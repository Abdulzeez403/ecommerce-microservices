const { Worker } = require('bullmq');
const Notification = require('../models/Notification');

const startWorker = () => {
  const worker = new Worker('notification-queue', async (job) => {
    const { userId, message, type } = job.data;
    
    try {
      const notification = new Notification({
        userId,
        message,
        type
      });

      await notification.save();
      console.log(`[Worker] Notification processed for user ${userId}: ${message}`);
    } catch (error) {
      console.error(`[Worker] Failed to process notification:`, error.message);
      throw error; // Let BullMQ handle retries
    }
  }, {
    connection: {
      url: process.env.REDIS_URL
    }
  });

  worker.on('completed', job => console.log(`Job ${job.id} completed!`));
  worker.on('failed', (job, err) => console.error(`Job ${job.id} failed: ${err.message}`));
};

module.exports = startWorker;
