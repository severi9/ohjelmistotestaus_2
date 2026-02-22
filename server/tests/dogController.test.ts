import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { getDogImage } from '../controllers/dogController';
import * as dogService from '../services/dogService';

describe('getDogImage controller - positive test', () => {
  const mockedServiceResponse = {
    imageUrl: 'https://images.dog.ceo/breeds/terrier-welsh/lucy.jpg',
    status: 'success',
  };

  beforeEach(() => {
    vi.spyOn(dogService, 'getRandomDogImage')
      .mockResolvedValue(mockedServiceResponse);
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('should return success true and mocked service JSON', async () => {
    const req = {} as any;

    const jsonMock = vi.fn();
    const statusMock = vi.fn().mockReturnThis(); 

    const res = {
      json: jsonMock,
      status: statusMock,
    } as any;

    await getDogImage(req, res);

    expect(dogService.getRandomDogImage).toHaveBeenCalledTimes(1);

    expect(jsonMock).toHaveBeenCalledWith({
      success: true,
      data: mockedServiceResponse,
    });

    expect(statusMock).not.toHaveBeenCalled();
  });
});

