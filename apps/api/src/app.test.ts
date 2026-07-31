import { describe, expect, it } from 'vitest';
import { buildApp } from './app.js';

describe('Factory Hub API', () => {
  it('returns service health', async () => {
    const app = buildApp();
    const response = await app.inject({ method: 'GET', url: '/health' });

    expect(response.statusCode).toBe(200);
    expect(response.json()).toMatchObject({
      status: 'ok',
      service: 'factory-hub-api',
    });

    await app.close();
  });

  it('returns the demonstrative M37 map', async () => {
    const app = buildApp();
    const response = await app.inject({ method: 'GET', url: '/api/factory-map' });

    expect(response.statusCode).toBe(200);
    expect(response.json()).toMatchObject({
      id: 'm37',
      dataStatus: 'DEMONSTRATIVE',
    });

    await app.close();
  });
});
