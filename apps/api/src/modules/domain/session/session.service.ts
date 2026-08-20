import { Injectable } from '@nestjs/common';
import { generateToken } from '../../../common/utils/generate-token';
import { RedisService } from '../../common/redis/redis.service';
import { UserService } from '../user/user.service';
import { SessionSchema, TSession } from '../../../common/model';

@Injectable()
class SessionService {
  private readonly SESSION_REDIS_KEY_PREFIX = 'session:';

  constructor(
    private redisService: RedisService,
    private userService: UserService,
  ) {}

  async createSession(phoneNumber: string) {
    const hasUser = await this.userService.hasUser(phoneNumber);
    if (!hasUser) {
      await this.userService.createUser(phoneNumber);
    }

    const token = generateToken();
    const sessionKey = `${this.SESSION_REDIS_KEY_PREFIX}${token}`;
    const sessionInfo: TSession = {
      userId: phoneNumber,
    };
    await this.redisService.client.hSet(sessionKey, sessionInfo);
    await this.redisService.client.expire(sessionKey, 60);

    return token;
  }

  async getSession(token: string): Promise<TSession | null> {
    const sessionKey = `${this.SESSION_REDIS_KEY_PREFIX}${token}`;
    const session = await this.redisService.client.hGetAll(sessionKey);

    const result = SessionSchema.safeParse(session);

    if (!result.success) {
      console.error('Ошибка валидации сессии: ' + result.error.message);
      return null;
    }
    return result.data;
  }

  async expireSession(token: string) {
    const sessionKey = `${this.SESSION_REDIS_KEY_PREFIX}${token}`;
    await this.redisService.client.expire(sessionKey, 0);
  }
}

export { SessionService };
