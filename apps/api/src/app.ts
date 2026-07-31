import cors from '@fastify/cors';
import Fastify from 'fastify';
import { building1Map, factoryMap, machine37Map } from './data/factory.js';

export function buildApp() {
  const app = Fastify({ logger: false });

  app.register(cors, {
    origin: process.env.WEB_ORIGIN ?? 'http://localhost:5173',
  });

  app.get('/health', async () => ({
    status: 'ok',
    service: 'factory-hub-api',
    version: '0.2.0',
  }));

  app.get('/api/factory-map', async () => factoryMap);

  app.get('/api/buildings/building-1/map', async () => building1Map);

  app.get('/api/machines/m37/map', async () => machine37Map);

  app.get('/api/panels', async () => machine37Map.electricalLocation.panels);

  return app;
}
