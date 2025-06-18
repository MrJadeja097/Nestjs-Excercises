import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards, UseInterceptors } from '@nestjs/common';
import { StaffService } from './staff.service';
import { CreateStaffDto } from './dto/Staff Request Dtos/create-staff.dto';
import { UpdateStaffDto } from './dto/Staff Request Dtos/update-staff.dto';
import { GetAllStaffService } from './services/get-all-staff.service';
import { AuthGuard } from 'src/Guards/tokenAuth.guard';
import { ApiBearerAuth } from '@nestjs/swagger';
import { LoggingInterceptor } from 'src/Interceptors/logging.interceptor';
import { CreateStaffService } from './services/create-staff.service';
import { GetStaffByArgsService } from './services/get-staff-by-args.service';
import { StaffEntity } from './entities/staff.entity';

@UseInterceptors(LoggingInterceptor)
@ApiBearerAuth('access-token')
@UseGuards(AuthGuard)
@Controller('staff')
export class StaffController {
  constructor(
    private readonly staffService: StaffService,
    private readonly getAllStaffService: GetAllStaffService,
    private readonly createStaffService: CreateStaffService,
    private readonly getStaffByArgsService: GetStaffByArgsService,
  ) {}

  @Post()
  create(@Body() createStaffDto: CreateStaffDto) {
    return this.createStaffService.create(createStaffDto);
  }

  @Get('all')
  findAll() {
    return this.getAllStaffService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.staffService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateStaffDto: UpdateStaffDto) {
    return this.staffService.update(+id, updateStaffDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.staffService.remove(+id);
  }

  @Post('find-user-by-args')
  findStaffByArgs(@Body() staffColums: Partial<StaffEntity>){
    return this.getStaffByArgsService.findByArgs(staffColums)
  }
}
