import { Controller, Get, Param, ParseIntPipe } from '@nestjs/common';
import { UserService } from './user.service';
import { User } from 'src/interfaces';

@Controller('users')
export class UserController {
  constructor(private users: UserService) {}

  @Get('all')
  async getAllUsers(): Promise<User[] | Error> {
    return await this.users.allUsers();
  }

  @Get(':id')
  getUserById(@Param('id', ParseIntPipe) id: number): Promise<User | Error> {
    return this.users.userById(id);
  }
}
