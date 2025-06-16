import { faker } from '@faker-js/faker/.';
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

  @LogExecutionTime()
  async trainSeeder(train_count: number) {
    const trains: TrainEntity[] = await Promise.all(
      Array(train_count)
        .fill('')
        .map(async (_, index) => {
          const train = new TrainEntity();
          train.name = faker.airline.airline.name;
          train.description = faker.lorem.words(11);
          train.status = faker.helpers.enumValue(TrainStatus)
          train.top_speed = faker.number.int({min:100, max:200})
          train.total_coaches = faker.number.int({min: 3, max:50})
          return train;
        }),
    );

    return await this.trainRepo.save(trains);
  }
}
