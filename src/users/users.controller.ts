import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
} from '@nestjs/common';
import { CreateUserDto } from './dto/Request User Dto/create-user.dto';
import { UpdateUserDto } from './dto/Request User Dto/update-user.dto';
import { CreateUserService } from '../services/create-user.service';
import { GetAllUsersService } from 'src/services/get-all-users.service';
import { GetUserByIdService } from 'src/services/get-user-by-id.service';
import { UpdateUserService } from 'src/services/update-user.service';
import { RemoveUserService } from 'src/services/remove-user.service';

@Controller('users')
export class UsersController {
  constructor(
    private readonly createUserService: CreateUserService,
    private readonly getAllUsersService: GetAllUsersService,
    private readonly getUserByIdService: GetUserByIdService,
    private readonly updateUserService: UpdateUserService,
    private readonly removeUserService: RemoveUserService,
  ) {}

  @Post('/addUser')
  create(@Body() createUserDto: CreateUserDto) {
    return this.createUserService.create(createUserDto);
  }

  @Get('all')
  findAll() {
    return this.getAllUsersService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.getUserByIdService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateUserDto: UpdateUserDto) {
    return this.updateUserService.update(+id, updateUserDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.removeUserService.remove(+id);
  }
}
