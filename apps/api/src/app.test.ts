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
      version: '0.2.0',
    });

    await app.close();
  });

  it('returns the plant hierarchy with Building 1', async () => {
    const app = buildApp();
    const response = await app.inject({ method: 'GET', url: '/api/factory-map' });

    expect(response.statusCode).toBe(200);
    expect(response.json()).toMatchObject({
      id: 'pilot-plant',
      buildings: [{ id: 'building-1', orientation: 'VERTICAL' }],
    });

    await app.close();
  });

  it('returns the provisional Building 1 layout', async () => {
    const app = buildApp();
    const response = await app.inject({ method: 'GET', url: '/api/buildings/building-1/map' });

    expect(response.statusCode).toBe(200);
    expect(response.json()).toMatchObject({
      id: 'building-1',
      layoutStatus: 'PROVISIONAL',
      circulation: { rightExitLane: true },
    });
    expect(response.json().machines).toHaveLength(10);

    await app.close();
  });

  it('keeps the demonstrative M37 detail available', async () => {
    const app = buildApp();
    const response = await app.inject({ method: 'GET', url: '/api/machines/m37/map' });

    expect(response.statusCode).toBe(200);
    expect(response.json()).toMatchObject({ id: 'm37', dataStatus: 'DEMONSTRATIVE' });

    await app.close();
  });
});
