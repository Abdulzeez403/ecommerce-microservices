const express = require('express');
const bodyParser = require('body-parser');
const mongoose = require('mongoose');
const swaggerUi = require('swagger-ui-express');
const swaggerJsdoc = require('swagger-jsdoc');
const config = require('./config');
const authRoutes = require('./routes/auth');
const proxyRoutes = require('./routes/proxy');

const app = express();

// Swagger definition
const swaggerOptions = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'E-commerce Microservices API',
      version: '1.0.0',
      description: 'API Documentation for E-commerce Microservices',
    },
    servers: [
      {
        url: 'http://localhost:3000',
      },
    ],
  },
  apis: ['./src/routes/*.js', './src/index.js'], // paths to files with annotations
};

const swaggerSpec = swaggerJsdoc(swaggerOptions);
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

app.use(bodyParser.json());// MongoDB Connection
mongoose.connect(config.mongodbUri)
  .then(() => console.log('API Gateway: Connected to MongoDB'))
  .catch(err => console.error('API Gateway: MongoDB connection error:', err));

// Proxy routes
app.use('/', proxyRoutes);

if (process.env.NODE_ENV !== 'test') {
  app.listen(config.port, () => {
    console.log(`API Gateway running on port ${config.port}`);
  });
}

module.exports = app;
