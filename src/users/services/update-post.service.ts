import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { getMapperToken } from '@automapper/nestjs';
import { Mapper } from '@automapper/core';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { UpdateUserDto } from '../dto/Request User Dto/update-user.dto';
import { UserMainDto } from '../dto/Main User Dto/UserMain.dto';
import { User } from '../entities/user.entity';
import { CreateUserDto } from '../dto/Request User Dto/create-user.dto';


@Injectable()
export class UpdateUserService {
  constructor(
    @Inject(getMapperToken()) private mapper: Mapper,
    @InjectRepository(User) private userRepository: Repository<User>,
  ) {}

  async update(id: number, updateUserDto: UpdateUserDto) {
    let response = await this.userRepository.findOne({where: {id}});
    if (!response) {
      return new NotFoundException();
    }
    const updateUserDtoMap =  this.mapper.map(updateUserDto, UserMainDto, CreateUserDto);
    console.log("-------------------",updateUserDtoMap);
    
 return await this.userRepository
        .createQueryBuilder()
        .update(User)
        .set(updateUserDtoMap)
        .where('id = :id', { id: id })
        .execute();
    // return this.userRepository.save(oldUserData);
  }
}
