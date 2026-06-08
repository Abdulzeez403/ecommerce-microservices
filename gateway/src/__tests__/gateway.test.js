const request = require('supertest');
const jwt = require('jsonwebtoken');
const app = require('../index');
const config = require('../config');

describe('Gateway Auth Middleware', () => {
  const testSecret = 'test-secret';
  
  // Temporarily override secret for testing if needed, 
  // but better to use what's in config if possible.
  
  it('should block requests without a token on protected routes', async () => {
    const res = await request(app).get('/orders');
    expect(res.statusCode).toEqual(403);
    expect(res.body).toHaveProperty('message', 'No token provided');
  });

  it('should block requests with an invalid token', async () => {
    const res = await request(app)
      .get('/orders')
      .set('Authorization', 'Bearer invalid-token');
    expect(res.statusCode).toEqual(401);
  });

  it('should allow requests with a valid token', async () => {
    const token = jwt.sign({ username: 'test' }, config.jwtSecret);
    // Note: This will try to proxy to the Order Service, 
    // which might fail in a unit test environment if the service is down.
    // In a real integration test, we would mock the proxy or have the service up.
    const res = await request(app)
      .get('/orders')
      .set('Authorization', `Bearer ${token}`);
    
    // Even if it fails to proxy (500), it should have passed the 401/403 auth stage.
    expect(res.statusCode).not.toEqual(401);
    expect(res.statusCode).not.toEqual(403);
  });
});
