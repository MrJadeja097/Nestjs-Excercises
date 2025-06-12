import { Inject, Injectable } from '@nestjs/common';
import { getMapperToken } from '@automapper/nestjs';
import { Mapper } from '@automapper/core';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { User } from '../entities/user.entity';
import { CreateUserDto } from '../dto/Request User Dto/create-user.dto';
import { UserMainDto } from '../dto/Main User Dto/UserMain.dto';

@Injectable()
export class CreateUserService {
  constructor(
    @Inject(getMapperToken()) private mapper: Mapper,
    @InjectRepository(User) private userRepository: Repository<User>,
  ) {}

  async create(createUserDto: CreateUserDto) {
    const mapCreateUserDto = this.mapper.map(
      createUserDto,
      UserMainDto,
      CreateUserDto,
    );

    const user = this.userRepository.create(mapCreateUserDto);

    return this.userRepository.save(user);
  }
}
