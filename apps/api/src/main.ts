import { NestFactory } from '@nestjs/core';
import cookieParser from 'cookie-parser';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.use(cookieParser(process.env.SECRET));
  app.enableCors({ origin: 'https://localhost:3000', credentials: true });
  await app.listen(process.env.PORT ?? 5001);
}
bootstrap();
