import { faker } from '@faker-js/faker/.';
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

  @LogExecutionTime()
  async stationSeeder(station_count: number) {
    const stations: StationEntity[] = await Promise.all(
      Array(station_count)
        .fill('')
        .map(async (_, index) => {
          const station = new StationEntity();
          station.name = faker.location.city()
          station.latitude = faker.location.latitude()
          station.longitude = faker.location.longitude()
          station.railLine = getRailLine(index);
          return station;
        }),
    );

    return await this.stationRepo.save(stations);
  }
}

function getRailLine(index: number) : number {
    if (index <15 ) {
        return 1;
    } else if (15 <= index && index < 30) {
        return 2;
    } else if(30 <= index && index < 45){
        return 3;
    } else {
        return 4;
    }
}
