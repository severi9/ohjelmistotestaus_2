import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { getRandomDogImage } from '../services/dogService';

describe('getRandomDogImage - positive test', () => {
  const mockedApiResponse = {
    message: 'https://images.dog.ceo/breeds/terrier-welsh/lucy.jpg',
    status: 'success',
  };

  beforeEach(() => {
    vi.spyOn(global, 'fetch').mockResolvedValue({
      ok: true,
      status: 200,
      json: vi.fn().mockResolvedValue(mockedApiResponse),
    } as unknown as Response);
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('should return correct imageUrl and success status and call fetch once', async () => {
    const result = await getRandomDogImage();

    // imageUrl equals message from mocked API
    expect(result.imageUrl).toBe(mockedApiResponse.message);

    // status is success
    expect(result.status).toBe('success');

    // fetch called once
    expect(global.fetch).toHaveBeenCalledTimes(1);
  });
});

describe('getRandomDogImage - negative test (500)', () => {
  beforeEach(() => {
    vi.spyOn(global, 'fetch').mockResolvedValue({
      ok: false,
      status: 500,
    } as unknown as Response);
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });
  it('should reject and throw correct error when API returns 500', async () => {
    await expect(getRandomDogImage()).rejects.toThrow(
      'Failed to fetch dog image: Dog API returned status 500'
    );

    expect(global.fetch).toHaveBeenCalledTimes(1);
  });
});