import { Module } from '@nestjs/common';
import { CartService } from './cart.service';
import { RedisModule } from '../../common/redis/redis.module';
import { PrismaModule } from '../../common/prisma/prisma.module';
import { CartController } from './cart.controller';

@Module({
  imports: [RedisModule, PrismaModule],
  controllers: [CartController],
  providers: [CartService],
})
export class CartModule {}
