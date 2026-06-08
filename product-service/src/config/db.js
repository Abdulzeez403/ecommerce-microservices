const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Product Service: Connected to MongoDB');
  } catch (err) {
    console.error('Product Service: MongoDB connection error:', err);
    process.exit(1);
  }
};

module.exports = connectDB;
