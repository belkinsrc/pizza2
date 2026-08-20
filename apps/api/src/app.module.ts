import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ProductModule } from './modules/domain/product/product.module';
import { CategoryModule } from './modules/domain/category/category.module';
import { CartModule } from './modules/domain/cart/cart.module';
import { RedisService } from './modules/common/redis/redis.service';
import { RedisModule } from './modules/common/redis/redis.module';
import { SessionModule } from './modules/domain/session/session.module';

const connectionProvider = {
  provide: 'CONNECTION',
  useFactory: async (redisService: RedisService) => {
    await redisService.connect();
    return redisService;
  },
  inject: [RedisService],
};

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true, // Доступно во всех модулях
    }),
    RedisModule,
    ProductModule,
    CategoryModule,
    CartModule,
    SessionModule,
  ],
  controllers: [AppController],
  providers: [AppService, connectionProvider],
})
export class AppModule {}
