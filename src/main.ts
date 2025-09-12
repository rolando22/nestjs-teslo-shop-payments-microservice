import { NestFactory } from '@nestjs/core';
import { Logger } from '@nestjs/common';

import { AppModule } from './app.module';
import { envConfiguration } from '@config/app.config';

const envs = envConfiguration();

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  const logger = new Logger('NestApplication');

  await app.listen(envs.port, () => {
    logger.log(`Payments Microservice is running on port ${envs.port}`);
  });
}
bootstrap();
