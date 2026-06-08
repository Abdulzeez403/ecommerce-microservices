const Order = require('../models/Order');
const axios = require('axios');
const notificationQueue = require('../config/queue');

exports.createOrder = async (req, res) => {
  const { productId, quantity } = req.body;
  const userId = req.headers['x-user-id']; // Get user ID passed from Gateway

  try {
    // Communicate with Product Service to verify product
    console.log(`Order Service: Checking product ${productId}`);
    const productResponse = await axios.get(`${process.env.PRODUCT_SERVICE_URL}/${productId}`);
    const product = productResponse.data;

    const newOrder = new Order({
      productName: product.name,
      quantity,
      totalPrice: product.price * quantity,
      status: 'Created'
    });

    await newOrder.save();

    // Trigger Asynchronous Notification via BullMQ
    try {
      await notificationQueue.add('send-confirmation', {
        userId: userId || 'demo-user-id',
        message: `Order for ${product.name} has been placed successfully! (Async)`,
        type: 'order_confirmation'
      });
      console.log('Order Service: Notification added to queue');
    } catch (queueError) {
      console.error('Order Service: Failed to add to queue:', queueError.message);
    }

    res.status(201).json(newOrder);
  } catch (error) {
    if (error.response && error.response.status === 404) {
      res.status(404).json({ message: 'Product not found, order failed' });
    } else {
      res.status(500).json({ message: 'Error communicating with Product Service', error: error.message });
    }
  }
};

exports.getAllOrders = async (req, res) => {
  try {
    const orders = await Order.find();
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
