const Product = require('../models/Product');
const { client: redisClient } = require('../config/redis');

exports.getAllProducts = async (req, res) => {
  try {
    // 1. Check Redis Cache
    const cachedProducts = await redisClient.get('all_products');
    if (cachedProducts) {
      console.log('Product Service: Returning cached products');
      return res.json(JSON.parse(cachedProducts));
    }

    // 2. If not in cache, query MongoDB
    const products = await Product.find();
    
    // 3. Save to Redis Cache (set expiry to 1 hour)
    await redisClient.set('all_products', JSON.stringify(products), {
      EX: 3600
    });

    console.log('Product Service: Returning products from MongoDB');
    res.json(products);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getProductById = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (product) {
      res.json(product);
    } else {
      res.status(404).json({ message: 'Product not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Internal function to seed data
exports.seedData = async () => {
  const count = await Product.countDocuments();
  if (count === 0) {
    await Product.insertMany([
      { name: 'Laptop', price: 999, description: 'High performance laptop' },
      { name: 'Smartphone', price: 499, description: 'Latest smartphone' },
      { name: 'Headphones', price: 99, description: 'Noise cancelling headphones' }
    ]);
    console.log('Product Service: Sample data seeded');
  }
};
