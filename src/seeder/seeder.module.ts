import { Module } from '@nestjs/common';
import { StaffSeedService } from './services/staff.seed.service';
import { TrainsSeedService } from './services/trains.seed.service';
import { RailLinesSeedService } from './services/rail-lines.seed.service';
import { ActiveRoutesSeedService } from './services/active-routes.seed.service';
import { StationsSeedService } from './services/stations.seed.service';

@Module({
  providers: [StaffSeedService, TrainsSeedService, RailLinesSeedService, ActiveRoutesSeedService, StationsSeedService]
})
export class SeederModule {}
