import { MiddlewareConsumer, Module, NestModule } from '@nestjs/common';
import { ActiveRoutesModule } from './active-routes/routes.module';
import { TrainsModule } from './trains/trains.module';
import { StationsModule } from './stations/stations.module';
import { RailLinesModule } from './rail-lines/rail-lines.module';
import { ConfigModule } from '@nestjs/config';
import { StaffModule } from './staff/staff.module';
import * as Joi from 'joi';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AppDataSource } from './config/typeorm-config';
import { AuthenticateTokenMiddleware } from './Middlewares/token-check.middleware';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      validationSchema: Joi.object({
        DATABASE_HOST: Joi.string().required(),
        DATABASE_USERNAME: Joi.string().required(),
        DATABASE_PASSWORD: Joi.string().required(),
        DATABASE_PORT: Joi.string().required(),
        DATABASE_NAME: Joi.string().required(),
        PORT: Joi.string().required(),
      }),
      envFilePath: './.env',
    }),
    TypeOrmModule.forRoot(AppDataSource.options),
    ActiveRoutesModule,
    TrainsModule,
    StationsModule,
    RailLinesModule,
    StaffModule,
  ],
  providers: [],
})
export class AppModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer.apply(AuthenticateTokenMiddleware).forRoutes('staff');
  }
}
