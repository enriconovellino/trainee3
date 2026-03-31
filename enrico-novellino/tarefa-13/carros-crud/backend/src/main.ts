import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  // Utilizo o cors porque estou usando duas portas diferentes 3000 -> Backend e 4200 -> frontend (BD não entra)
  app.enableCors();
  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
