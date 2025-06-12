import { Mapper, MappingProfile, createMap } from '@automapper/core';
import { AutomapperProfile, InjectMapper } from '@automapper/nestjs';
import { Injectable } from '@nestjs/common';
import { UserMainDto } from '../dto/Main User Dto/UserMain.dto';
import { CreateUserDto } from '../dto/Request User Dto/create-user.dto';
import { UserResponseDto } from '../dto/Response User Dto/UserResponse.dto';
import { UpdateUserDto } from '../dto/Request User Dto/update-user.dto';


Injectable();
export class AutoMapperProfile extends AutomapperProfile {
  constructor(@InjectMapper() mapper: Mapper) {
    super(mapper);
  }
  get profile(): MappingProfile {
    return (mapper) => {
        createMap(mapper, UserMainDto, CreateUserDto)
        createMap(mapper, UserMainDto, UserResponseDto)
        createMap(mapper, UserMainDto, UpdateUserDto)
    };
  }
}
