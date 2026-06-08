const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('User Service: Connected to MongoDB');
  } catch (err) {
    console.error('User Service: MongoDB connection error:', err);
    process.exit(1);
  }
};

module.exports = connectDB;
