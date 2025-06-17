import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { StaffEntity } from '../entities/staff.entity';
import { Repository } from 'typeorm';

@Injectable()
export class GetAllStaffService {
  constructor(@InjectRepository(StaffEntity) private  staffRepo: Repository<StaffEntity>) {}

  async findAll() {
    return this.staffRepo.find()
  }
}