import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';

import { envConfiguration } from '@config/app.config';
import { envSchema } from '@config/env.schema';

@Module({
  imports: [
    ConfigModule.forRoot({
      load: [envConfiguration],
      validationSchema: envSchema,
      isGlobal: true,
    }),
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}
