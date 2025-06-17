import * as Faker  from '@faker-js/faker';
import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { RailLineEntity } from 'src/rail-lines/entities/rail-line.entity';
import { LogExecutionTime } from 'src/utils/executionTimeLogger.util';
import { Repository } from 'typeorm';

@Injectable()
export class RailLinesSeedService {
  constructor(
    @InjectRepository(RailLineEntity)
    private readonly railLineRepo: Repository<RailLineEntity>,
  ) {}
public faker = Faker.faker;
  @LogExecutionTime()
  async railLineSeeder(railLine_count: number) {
    const railLines: RailLineEntity[] = await Promise.all(
      Array(railLine_count)
        .fill('')
        .map(async (_, index) => {
          const railLine = new RailLineEntity();
          railLine.description = this.faker.lorem.words(11);
          railLine.name = this.faker.location.ordinalDirection();
          railLine.totalLength = this.faker.number.int({ min: 400, max: 1500 });
          railLine.startStation = findStations(index);
          railLine.endStation = findStations(index);
          railLine.totalStations = 15;
          return railLine;
        }),
    );

    return await this.railLineRepo.save(railLines);
  }
}

function findStations(index: number): number {
  if (index == 0) {
    return this.faker.number.int({ min: 1, max: 15 });
  } else if (index == 1) {
    return this.faker.number.int({ min: 15, max: 30 });
  } else if (index == 2) {
    return this.faker.number.int({ min: 30, max: 45 });
  } else {
    return this.faker.number.int({ min: 45, max: 60 });
  }
}
