import * as Faker from '@faker-js/faker';
import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { StaffEntity, StaffRole } from 'src/staff/entities/staff.entity';
import { LogExecutionTime } from 'src/utils/executionTimeLogger.util';
import { Repository } from 'typeorm';

@Injectable()
export class StaffSeedService {
  constructor(
    @InjectRepository(StaffEntity)
    private readonly staffRepo: Repository<StaffEntity>,
  ) {}
public faker = Faker.faker;
  @LogExecutionTime()
  async staffSeeder(staff_count: number) {
    const staff_members : StaffEntity[] = await Promise.all(
      Array(staff_count)
        .fill('')
        .map(async (_, index) => {
          const staff = new StaffEntity();
          staff.firstName = this.faker.person.firstName();
          staff.lastName = this.faker.person.lastName();
          staff.Address = this.faker.location.street();
          staff.city = this.faker.location.city();
          staff.mobileNumber = this.faker.phone.number();
          staff.email = this.faker.internet.email();
          staff.role = getStaffRole(index);

          return staff;
        }),
    );

    return await this.staffRepo.save(staff_members)
  }
}

function getStaffRole(index: number) {
  if (index == 0) {
    return StaffRole.ADMIN
  } else if (index > 0 && index <= 10) {
    return StaffRole.DRIVER
  } else if ( 10 < index && index <= 20) {
    return StaffRole.BACK_GUARD
  } else {
    return StaffRole.MANAGEMENT
  }
}
