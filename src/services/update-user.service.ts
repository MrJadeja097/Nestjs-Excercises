import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { getMapperToken } from '@automapper/nestjs';
import { Mapper } from '@automapper/core';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from 'src/users/entities/user.entity';
import { UserMainDto } from 'src/users/dto/Main User Dto/UserMain.dto';
import { UserResponseDto } from 'src/users/dto/Response User Dto/UserResponse.dto';
import { UpdateUserDto } from 'src/users/dto/Request User Dto/update-user.dto';
import { CreateUserDto } from 'src/users/dto/Request User Dto/create-user.dto';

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
    const updateUserDtoMap =  this.mapper.map(updateUserDto, UserMainDto, UpdateUserDto);
    const oldUserData = this.mapper.map(response, UserMainDto,UpdateUserDto);

    // Object.assign(updateUserDtoMap, response ) 
    console.log("------------------------------------------",updateUserDtoMap);
    
    // oldUserData.name = updateUserDtoMap.name ? updateUserDtoMap.name : oldUserData.name;
    // oldUserData.email = updateUserDtoMap.email ? updateUserDtoMap.email : oldUserData.email;
    // oldUserData.city = updateUserDtoMap.city ? updateUserDtoMap.city : oldUserData.city;
    // oldUserData.mobileNo = updateUserDtoMap.mobileNo ? updateUserDtoMap.mobileNo : oldUserData.mobileNo;
    
    // console.log("------------------------------------------",response);
 return await this.userRepository
        .createQueryBuilder()
        .update(User)
        .set(updateUserDtoMap)
        .where('id = :id', { id: id })
        .execute();
    // return this.userRepository.save(oldUserData);
  }
}
