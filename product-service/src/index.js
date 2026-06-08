require('dotenv').config();
const express = require('express');
const bodyParser = require('body-parser');
const connectDB = require('./config/db');
const { connectRedis } = require('./config/redis');
const productRoutes = require('./routes/productRoutes');
const productController = require('./controllers/productController');

const app = express();
const PORT = process.env.PORT || 3001;

// Connect to Databases
connectDB().then(() => {
  productController.seedData();
});
connectRedis();

app.use(bodyParser.json());

// Routes
app.use('/', productRoutes);

if (process.env.NODE_ENV !== 'test') {
  app.listen(PORT, () => {
    console.log(`Product Service running on port ${PORT}`);
  });
}

module.exports = app;
