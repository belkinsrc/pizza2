import { Module } from '@nestjs/common';
import { SessionService } from './session.service';
import { RedisModule } from '../../common/redis/redis.module';
import { UserModule } from '../user/user.module';
import { SessionController } from './session.controller';

@Module({
  imports: [RedisModule, UserModule],
  controllers: [SessionController],
  providers: [SessionService],
  exports: [SessionService],
})
export class SessionModule {}
