import { Body, Controller, Get, HttpException, Param, ParseIntPipe, Post, UsePipes, ValidationPipe } from '@nestjs/common';
import { UserService } from './user.service';
import { UserDto } from './dto/user.dto';
import { ApiTags } from '@nestjs/swagger';

@ApiTags('Users from JsonPlaceHolder')
@Controller('users')
export class UserController {
  constructor(private users: UserService) {}

  @Get('all')
  async getAllUsers(): Promise<UserDto[] | HttpException> {
    return await this.users.allUsers();
  }

  @Get(':id')
  getUserById(@Param('id', ParseIntPipe) id: number): Promise<UserDto | HttpException> {
    return this.users.userById(id);
  }

  @Post('add')
  createUser(@Body() userDto : UserDto): Promise<{ id: number; message: string } | HttpException> {
    return this.users.createUser(userDto);
  }
}
