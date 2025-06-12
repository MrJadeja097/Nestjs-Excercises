import { Inject, Injectable } from '@nestjs/common';
import { getMapperToken } from '@automapper/nestjs';
import { Mapper } from '@automapper/core';
import { CreateUserDto } from 'src/users/dto/Request User Dto/create-user.dto';
import { UserMainDto } from 'src/users/dto/Main User Dto/UserMain.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from 'src/users/entities/user.entity';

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
