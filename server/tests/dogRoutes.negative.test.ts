import { describe, it, expect, vi } from 'vitest';
import request from 'supertest';
import express from 'express';


const mockedErrorJson = {
  success: false,
  error: 'Failed to fetch dog image: Network error',
};

vi.mock('../controllers/dogController', () => ({
  getDogImage: async (_req: any, res: any) => {
    res.status(500).json(mockedErrorJson);
  },
}));

import dogRoutes from '../routes/dogRoutes';

describe('dogRoutes - negative test', () => {
  const createApp = () => {
    const app = express();
    app.use(express.json());
    app.use('/api/dogs', dogRoutes);
    return app;
  };

  it('GET /api/dogs/random should return 500 and error JSON', async () => {
    const app = createApp();

    const response = await request(app).get('/api/dogs/random');

    expect(response.status).toBe(500);

    expect(response.body.success).toBe(false);
    expect(response.body.error).toBe('Failed to fetch dog image: Network error');
  });
});