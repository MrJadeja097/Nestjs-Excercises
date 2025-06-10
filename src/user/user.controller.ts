import {Body,Controller,Get,HttpException,Param,Post} from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { GetAllUserService } from './services/get-all-user.service';
import { GetUserByIdService } from './services/get-user-by-id.service';
import { CreateUserService } from './services/create-user.service';
import { createUserDto } from './dto/create Dtos/createUser.dto';
import { CreateUserResponseDto } from './dto/createUserResponse.dto';
import { ResponseUserDto } from './dto/responseUser.dto';
import { GetPaginatedUserDataService } from './services/get-paginated-user-data.service';

@ApiTags('Users from JsonPlaceHolder')
@Controller('users')
export class UserController {
  constructor(
    private allUsers: GetAllUserService,
    private userById: GetUserByIdService,
    private createUser : CreateUserService,
    private paginatedUserData : GetPaginatedUserDataService
  ) {}

  @Get('all')
  async getAllUsers(): Promise<ResponseUserDto[] | HttpException> {
    return await this.allUsers.getAllUsers();
  }

  @Get(':id')
  getUserById(@Param('id') id: number): Promise<ResponseUserDto | HttpException> {
    return this.userById.getUserById(id);
  }

  @Post('add')
  createNewUser(
    @Body() userDto: createUserDto,
  ): Promise< CreateUserResponseDto| HttpException> {
    return this.createUser.createUser(userDto);
  }

  @Get('/:page/:limit')
  paginetedUsers(
    @Param('page') page: number,
    @Param('limit') limit: number,
  ): Promise<HttpException | ResponseUserDto[]> {
    return this.paginatedUserData.getPaginatedUsers(page, limit);
  }
}
