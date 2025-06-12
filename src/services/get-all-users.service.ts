import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { getMapperToken } from '@automapper/nestjs';
import { Mapper } from '@automapper/core';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from 'src/users/entities/user.entity';
import { UserMainDto } from 'src/users/dto/Main User Dto/UserMain.dto';
import { UserResponseDto } from 'src/users/dto/Response User Dto/UserResponse.dto';

@Injectable()
export class GetAllUsersService {
  constructor(
    @Inject(getMapperToken()) private mapper: Mapper,
    @InjectRepository(User) private userRepository: Repository<User>,
  ) {}

  async findAll() {
    const response =await  this.userRepository.find();
    if (!response) {
        return new NotFoundException()
    }
    const allUsers = this.mapper.mapArray(response, UserMainDto, UserResponseDto)
    return allUsers;
  }
}
