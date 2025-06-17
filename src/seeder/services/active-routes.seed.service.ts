import * as Faker from '@faker-js/faker';
import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { ActiveRouteEntity } from 'src/active-routes/entities/activeRoute.entity';
import { LogExecutionTime } from 'src/utils/executionTimeLogger.util';
import { Repository } from 'typeorm';

@Injectable()
export class ActiveRoutesSeedService {
  constructor(
    @InjectRepository(ActiveRouteEntity)
    private readonly activeRouteRepo: Repository<ActiveRouteEntity>,
  ) {}
public faker = Faker.faker;
  @LogExecutionTime()
  async activeRouteSeeder(activeRoute_count: number) {
    const activeRoutes: ActiveRouteEntity[] = await Promise.all(
      Array(activeRoute_count)
        .fill('')
        .map(async (_, index) => {
          const activeRoute = new ActiveRouteEntity();
          activeRoute.name = this.faker.airline.flightNumber();
          activeRoute.railLineId = getRailLine(index);
          activeRoute.startStation = findStations(activeRoute.railLineId);
          activeRoute.endStation = findStations(activeRoute.railLineId);
          activeRoute.driver = getDriver()!;
          activeRoute.back_guard = getGuard()!;
          activeRoute.trainId = getTrainId()!;
          activeRoute.total_length = this.faker.number.int({min: 200, max: 800})
          activeRoute.totla_time = this.faker.number.int({min:4, max: 17})
          return activeRoute;
        }),
    );

    return await this.activeRouteRepo.save(activeRoutes);
  }
}

function getRailLine(index: number): number {
  if (index < 4) {
    return 1;
  } else if (4 <= index && index < 8) {
    return 2;
  } else if (8 <= index && index < 12) {
    return 3;
  } else {
    return 4;
  }
}

function findStations(index: number): number {
  if (index == 1) {
    return Faker.faker.number.int({ min: 1, max: 15 });
  } else if (index == 2) {
    return Faker.faker.number.int({ min: 15, max: 30 });
  } else if (index == 3) {
    return Faker.faker.number.int({ min: 30, max: 45 });
  } else {
    return Faker.faker.number.int({ min: 45, max: 60 });
  }
}

const occupied_drivers: number[] = [];
const occupied_guards: number[] = [];

function getDriver() {
  // if (index > 0 && index <= 10) {
  let selected_num = get_random_num(1, 15);
  if (occupied_drivers.includes(selected_num)) {
    getDriver();
  } else {
    occupied_drivers.push(selected_num);
    return selected_num;
  }
}

function getGuard() {
  let selected_num = get_random_num(11, 20);
  if (occupied_guards.includes(selected_num)) {
    getGuard();
  } else {
    occupied_guards.push(selected_num);
    return selected_num;
  }
}

function get_random_num(min: number, max: number): number {
  return Faker.faker.number.int({ min: min, max: max });
}


const occupied_trains : number[] = []
function getTrainId(){
  let selected_train = get_random_num(1,15);
  if (occupied_trains.includes(selected_train)){
    getTrainId()
  } else {
    occupied_trains.push(selected_train);
    return selected_train;
  }
}