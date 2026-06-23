// src/utils/redis.ts
import { createClient } from 'redis';

export const redis = createClient({
  url: process.env.REDIS_URL || 'redis://localhost:6379',
});

export const connectRedis = async () => {
  redis.on('error', (err) => console.error('Redis Client Error', err));
  await redis.connect();
  console.log('Redis connected');
};
