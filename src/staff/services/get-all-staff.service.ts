import { HttpStatus, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { StaffEntity } from '../entities/staff.entity';
import { Repository } from 'typeorm';
import {
  RpcBaseException,
  RpcInternalServerErrorException,
} from 'src/exceptions';

@Injectable()
export class GetAllStaffService {
  constructor(
    @InjectRepository(StaffEntity) private staffRepo: Repository<StaffEntity>,
  ) {}

  async findAll() {
    try {
      const response = await this.staffRepo.findOne({where : {id:100}});
      if (!response) {
        throw new RpcBaseException(
          'No staff member found.',
          HttpStatus.NOT_FOUND,
        );
      }
      return response;
    } catch (error) {
      return new RpcInternalServerErrorException();
    }
  }
}
