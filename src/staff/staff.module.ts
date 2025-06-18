import { Module } from '@nestjs/common';
import { StaffService } from './staff.service';
import { StaffController } from './staff.controller';
import { CreateStaffService } from './services/create-staff.service';
import { GetAllStaffService } from './services/get-all-staff.service';
import { GetStaffByArgsService } from './services/get-staff-by-args.service';
import { UpdateStaffService } from './services/update-staff.service';
import { DeleteStaffService } from './services/delete-staff.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { StaffEntity } from './entities/staff.entity';

@Module({
  imports: [TypeOrmModule.forFeature([StaffEntity])],
  controllers: [StaffController],
  providers: [StaffService, CreateStaffService, GetAllStaffService, GetStaffByArgsService, UpdateStaffService, DeleteStaffService],
})
export class StaffModule {}
