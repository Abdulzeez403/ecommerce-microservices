require('dotenv').config();
const express = require('express');
const bodyParser = require('body-parser');
const connectDB = require('./config/db');
const startWorker = require('./config/worker');
const notificationRoutes = require('./routes/notificationRoutes');

const app = express();
const PORT = process.env.PORT || 3004;

// Connect to Database
connectDB();

// Start BullMQ Worker
startWorker();

app.use(bodyParser.json());

// Routes
app.use('/', notificationRoutes);

if (process.env.NODE_ENV !== 'test') {
  app.listen(PORT, () => {
    console.log(`Notification Service running on port ${PORT}`);
  });
}

module.exports = app;
