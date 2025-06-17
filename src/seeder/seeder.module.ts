import { Module } from '@nestjs/common';
import { StaffSeedService } from './services/staff.seed.service';
import { TrainsSeedService } from './services/trains.seed.service';
import { RailLinesSeedService } from './services/rail-lines.seed.service';
import { ActiveRoutesSeedService } from './services/active-routes.seed.service';
import { StationsSeedService } from './services/stations.seed.service';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { TrainEntity } from 'src/trains/entities/train.entity';
import { StationEntity } from 'src/stations/entities/station.entity';
import { StaffEntity } from 'src/staff/entities/staff.entity';
import { RailLineEntity } from 'src/rail-lines/entities/rail-line.entity';
import { ActiveRouteEntity } from 'src/active-routes/entities/activeRoute.entity';
import { AppDataSource } from 'src/config/typeorm-config';

@Module({
  imports: [
    ConfigModule.forRoot(),
    TypeOrmModule.forFeature([
      TrainEntity,
      StationEntity,
      StaffEntity,
      RailLineEntity,
      ActiveRouteEntity
    ]),
    TypeOrmModule.forRoot(AppDataSource.options)
  ],
  providers: [StaffSeedService, TrainsSeedService, RailLinesSeedService, ActiveRoutesSeedService, StationsSeedService]
})
export class SeederModule {}
