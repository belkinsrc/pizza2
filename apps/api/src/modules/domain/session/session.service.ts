import { Injectable } from '@nestjs/common';
import { generateToken } from '../../../common/utils/generate-token';
import { RedisService } from '../../common/redis/redis.service';
import { UserService } from '../user/user.service';
import { SessionSchema, TSession } from '../../../common/model';
import { TCookies } from '@pizza/contracts/cookies';
import {
  TVerification,
  TVerifyCodeResult,
  VerificationSchema,
} from './model/types';
import { VERIFICATION_ATTEMPT_LIMIT } from './model/consts';

@Injectable()
class SessionService {
  private readonly SESSION_REDIS_KEY_PREFIX = 'session:';

  constructor(
    private redisService: RedisService,
    private userService: UserService,
  ) {}

  async verifyCode(
    verificationToken: TCookies,
    code: string,
  ): Promise<TVerifyCodeResult> {
    const verificationKey = `${this.SESSION_REDIS_KEY_PREFIX}${verificationToken}`;

    const verificationRaw =
      await this.redisService.client.json.get(verificationKey);

    const verificationResult = VerificationSchema.safeParse(verificationRaw);

    if (!verificationResult.success) {
      console.error(
        'Ошибка валидации данных верификации: ' +
          verificationResult.error.message,
      );
      return {
        isVerified: false,
        isError: true,
        error: {
          statusCode: 400,
          message: verificationResult.error.message,
        },
        data: null,
      };
    }
    const verification = verificationResult.data;

    if (
      !verification.isVerified &&
      verification.attemptCount < VERIFICATION_ATTEMPT_LIMIT
    ) {
      if (code === verification.verificationCode) {
        verification.isVerified = true;
        return {
          isVerified: true,
          isError: false,
          error: null,
          data: {
            phoneNumber: verification.phoneNumber,
          },
        };
      } else {
        verification.attemptCount++;

        await this.redisService.client.json.set(
          verificationKey,
          '$',
          verification,
        );

        return {
          isVerified: false,
          isError: true,
          error: {
            statusCode: 400,
            message: 'Неверный код подтверждения.',
          },
          data: null,
        };
      }
    }

    if (verification.attemptCount >= VERIFICATION_ATTEMPT_LIMIT) {
      return {
        isVerified: false,
        isError: true,
        error: {
          statusCode: 429,
          message:
            'Превышено количество попыток ввода кода. Повторите попытку позже.',
        },
        data: null,
      };
    }

    return {
      isVerified: false,
      isError: false,
      error: null,
      data: null,
    };
  }

  async createVerification(phoneNumber: string) {
    const verificationCode = Math.floor(1000 + Math.random() * 9000).toString();
    console.log(verificationCode);

    const verification: TVerification = {
      verificationCode,
      phoneNumber,
      attemptCount: 0,
      resendCount: 0,
      resendCooldownSeconds: 30,
      isVerified: false,
    };
    const verificationToken = generateToken();
    const verificationKey = `${this.SESSION_REDIS_KEY_PREFIX}${verificationToken}`;

    await this.redisService.client.json.set(verificationKey, '$', verification);
    await this.redisService.client.expire(verificationKey, 60);
    return verificationToken;
  }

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

  async getSession(token: TCookies): Promise<TSession | null> {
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
