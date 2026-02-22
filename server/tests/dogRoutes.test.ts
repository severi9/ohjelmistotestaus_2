import { describe, it, expect, vi, afterEach } from 'vitest';
import request from 'supertest';
import express from 'express';

const mockedJson = {
  success: true,
  data: {
    imageUrl: 'https://images.dog.ceo/breeds/stbernard/n02109525_15579.jpg',
    status: 'success',
  },
};

vi.mock('../controllers/dogController', () => ({
  getDogImage: async (_req: any, res: any) => {
    res.status(200).json(mockedJson);
  },
}));

import dogRoutes from '../routes/dogRoutes';

afterEach(() => {
  vi.restoreAllMocks();
});

describe('dogRoutes - positive test', () => {
  it('GET /api/dogs/random should return 200 and expected JSON', async () => {
    const app = express();
    app.use(express.json());
    app.use('/api/dogs', dogRoutes);

    const response = await request(app).get('/api/dogs/random');

    expect(response.status).toBe(200);

    expect(response.body.success).toBe(true);

    expect(response.body.data.imageUrl).toBe(mockedJson.data.imageUrl);
  });
});
