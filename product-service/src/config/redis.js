const redis = require('redis');

const client = redis.createClient({
  url: process.env.REDIS_URL
});

client.on('error', (err) => console.error('Redis Client Error', err));

const connectRedis = async () => {
  try {
    await client.connect();
    console.log('Product Service: Connected to Redis');
  } catch (err) {
    console.error('Product Service: Redis connection error:', err);
  }
};

module.exports = { client, connectRedis };
