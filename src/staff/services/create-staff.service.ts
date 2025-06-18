import { Injectable } from '@nestjs/common';
import { CreateStaffDto } from '../dto/Staff Request Dtos/create-staff.dto';

@Injectable()
export class CreateStaffService {
    async create(staffCreateDto: CreateStaffDto){
        
    }
}
