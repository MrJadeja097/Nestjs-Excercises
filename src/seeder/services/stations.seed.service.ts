import * as Facker from '@faker-js/faker';
import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { StationEntity } from 'src/stations/entities/station.entity';
import { LogExecutionTime } from 'src/utils/executionTimeLogger.util';
import { Repository } from 'typeorm';

@Injectable()
export class StationsSeedService {
  constructor(
    @InjectRepository(StationEntity)
    private readonly stationRepo: Repository<StationEntity>,
  ) {}
  public faker = Facker.faker;
  @LogExecutionTime()
  async stationSeeder(station_count: number) {
    const stations: StationEntity[] = await Promise.all(
      Array(station_count)
        .fill('')
        .map(async (_, index) => {
          const station = new StationEntity();
          station.name = getUniqueCity()!;
          station.latitude = this.faker.location.latitude();
          station.longitude = this.faker.location.longitude();
          // station.railLine = getRailLine(index);
          return station;
        }),
    );
    console.log(
      '-------------------------------------------------------------------------',
      stations,
    );

    return await this.stationRepo.save(stations);
  }

  async seedRailLinesIntoStations() {
    let stations = await this.stationRepo.find();

    const updates = stations.map((station, index) => {
      station.railLine = getRailLine(index);
      return this.stationRepo.save(station);
    });

    const updates2 = await Promise.all(updates);

    return await this.stationRepo.save(updates2);
  }
}

function getRailLine(index: number): number {
  if (index < 15) {
    return 1;
  } else if (15 <= index && index < 30) {
    return 2;
  } else if (30 <= index && index < 45) {
    return 3;
  } else {
    return 4;
  }
}

let occupies_cities: string[] = [];

function getUniqueCity() {
  const city: string = Facker.faker.location.city();
  if (occupies_cities.includes(city)) {
    getUniqueCity();
  } else {
    occupies_cities.push(city);
    return city;
  }
}
