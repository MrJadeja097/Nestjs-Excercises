import { Module } from '@nestjs/common';
import { RoutesModule } from './active-routes/routes.module';
import { TrainsModule } from './trains/trains.module';
import { StationsModule } from './stations/stations.module';
import { ManagementModule } from './management/management.module';
import { RailLinesModule } from './rail-lines/rail-lines.module';
import { ConfigModule } from '@nestjs/config';
import * as Joi from 'joi';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      validationSchema: Joi.object({
        DATABASE_HOST: Joi.string().required(),
        DATABASE_USERNAME : Joi.string().required(),
          DATABASE_PASSWORD: Joi.string().required(),
          DATABASE_PORT : Joi.string().required(),
          DATABASE_NAME : Joi.string().required(),
            PORT: Joi.string().required()
      }),
      envFilePath: "./.env"
    }),
    RoutesModule,
    TrainsModule,
    StationsModule,
    ManagementModule,
    RailLinesModule,
  ],
})
export class AppModule {}
