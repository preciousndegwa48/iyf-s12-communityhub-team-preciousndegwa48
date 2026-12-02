import request from 'supertest';
import app from './server.js';

describe('GET /api/posts', () => {
  it('should return posts array', async () => {
    const res = await request(app).get('/api/posts');
    expect(res.statusCode).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
  });
});