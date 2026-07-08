import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ProductModule } from './modules/domain/product/product.module';
import { CategoryModule } from './modules/domain/category/category.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true, // Доступно во всех модулях
    }),
    ProductModule,
    CategoryModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
