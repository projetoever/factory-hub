import cors from '@fastify/cors';
import Fastify from 'fastify';
import { factoryMap } from './data/factory.js';

export function buildApp() {
  const app = Fastify({ logger: false });

  app.register(cors, {
    origin: process.env.WEB_ORIGIN ?? 'http://localhost:5173',
  });

  app.get('/health', async () => ({
    status: 'ok',
    service: 'factory-hub-api',
    version: '0.1.0',
  }));

  app.get('/api/factory-map', async () => factoryMap);

  app.get('/api/panels', async () => factoryMap.electricalLocation.panels);

  return app;
}

