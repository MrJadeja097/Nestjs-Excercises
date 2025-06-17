import * as Faker from '@faker-js/faker';
import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { TrainEntity, TrainStatus } from 'src/trains/entities/train.entity';
import { LogExecutionTime } from 'src/utils/executionTimeLogger.util';
import { Repository } from 'typeorm';

@Injectable()
export class TrainsSeedService {
  constructor(
    @InjectRepository(TrainEntity)
    private readonly trainRepo: Repository<TrainEntity>,
  ) {}
  public faker = Faker.faker;
  @LogExecutionTime()
  async trainSeeder(train_count: number) {
    const trains: TrainEntity[] = await Promise.all(
      Array(train_count)
        .fill('')
        .map(async () => {
          const train = new TrainEntity();
          train.name = this.faker.airline.airline.name;
          train.description = this.faker.lorem.words(11);
          train.status = this.faker.helpers.enumValue(TrainStatus)
          train.top_speed = this.faker.number.int({min:100, max:200})
          train.total_coaches = this.faker.number.int({min: 3, max:50})
          return train;
        }),
    );

    return await this.trainRepo.save(trains);
  }
}