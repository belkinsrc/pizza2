import { Injectable } from '@nestjs/common';
import { createClient, RedisClientType } from 'redis';

@Injectable()
class RedisService {
  public client: RedisClientType;

  constructor() {
    this.client = createClient({
      username: 'default',
      password: '9oyFdnLXbTbn7h76ngXhf7SkSGWVIHhw',
      pingInterval: 30000,
      socket: {
        host: 'cosmic-macrofast-uplifted-95513.db.redis.io',
        port: 17958,
        keepAlive: true,
        reconnectStrategy: (retries) => Math.min(retries * 100, 3000),
      },
    });

    this.client.on('error', (err) => console.error('Redis Client Error', err));
  }

  async connect() {
    await this.client.connect();
  }
}

export { RedisService };
