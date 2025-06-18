import { HttpStatus, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { ArgumentNilException, RpcBaseException, RpcInternalServerErrorException } from 'src/exceptions';
import {  Repository } from 'typeorm';
import { StaffEntity } from '../entities/staff.entity';

@Injectable()
export class GetStaffByArgsService {
      constructor(@InjectRepository(StaffEntity) private staffRepo: Repository<StaffEntity>) {}
    
      async findbyId() {
        try{
          const response = await this.staffRepo.findOne({where: {id:100}})
          
          if (!response) {
            return new RpcBaseException("No staff member found.", HttpStatus.NOT_FOUND )
          }
          return response
        } catch (error) {
          return new RpcInternalServerErrorException()
        }
      }

      async findByArgs(staffColumns : Partial<StaffEntity>){
        try{

          if (!staffColumns) return new ArgumentNilException("Not found any of following staff column arguments")

          const response = await this.staffRepo.findOne({where: staffColumns})
          
          if (!response) {
            return new RpcBaseException("No staff member found.", HttpStatus.NOT_FOUND )
          }
          return response;
        } catch (error) {
          return new RpcInternalServerErrorException()
        }
      }
}
