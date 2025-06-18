import { NestFactory } from "@nestjs/core";
import { SeederModule } from "./seeder.module";
import { TrainsSeedService } from "./services/trains.seed.service";
import { StaffSeedService } from "./services/staff.seed.service";
import { StationsSeedService } from "./services/stations.seed.service";
import { RailLinesSeedService } from "./services/rail-lines.seed.service";
import { ActiveRoutesSeedService } from "./services/active-routes.seed.service";

async function bootstrap() {
  const app = await NestFactory.create(SeederModule);

  const trainSeedService = app.get(TrainsSeedService);
  const staffSeedService = app.get(StaffSeedService);
  const stationSeedService = app.get(StationsSeedService);
  const raillineSeedService = app.get(RailLinesSeedService);
  const activeRouteSeedService = app.get(ActiveRoutesSeedService);

  // console.log('Seeding Staff...');
  // await staffSeedService.staffSeeder(30)

  // console.log('Seeding Trains...');
  // await trainSeedService.trainSeeder(20);

  // console.log('Seeding Stations...');
  // await stationSeedService.stationSeeder(60);

  // console.log('Seeding Rail Lines...');
  // await raillineSeedService.railLineSeeder(4);

  // console.log('Seeding Stations - railines...');
  // await stationSeedService.seedRailLinesIntoStations()

  // console.log('Seeding Active Routes...');
  // await activeRouteSeedService.activeRouteSeeder(16);

  await app.close();
  console.log('Seeding is complete.');
}

bootstrap()