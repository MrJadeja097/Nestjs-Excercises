import { Mapper, MappingProfile, createMap } from '@automapper/core';
import { AutomapperProfile, InjectMapper } from '@automapper/nestjs';
import { Injectable } from '@nestjs/common';
import { UserMainDto } from '../users/dto/Main User Dto/UserMain.dto';
import { CreateUserDto } from '../users/dto/Request User Dto/create-user.dto';
import { UserResponseDto } from '../users/dto/Response User Dto/UserResponse.dto';
import { UpdateUserDto } from '../users/dto/Request User Dto/update-user.dto';
import { PostsMainDto } from 'src/posts/dto/Main Post Dtos/PostsMain.dto';
import { PostCreateDto } from 'src/posts/dto/Request Post Dtos/create-post.dto';
import { PostResponseDto } from 'src/posts/dto/Response Post Dtos/PostResponse.dto';

Injectable();
export class AutoMapperProfile extends AutomapperProfile {
  constructor(@InjectMapper() mapper: Mapper) {
    super(mapper);
  }
  get profile(): MappingProfile {
    return (mapper) => {
      createMap(mapper, UserMainDto, CreateUserDto);
      createMap(mapper, UserMainDto, UserResponseDto);
      createMap(mapper, UserMainDto, UpdateUserDto);
      createMap(mapper, PostsMainDto, PostCreateDto);
      createMap(mapper, PostsMainDto, PostResponseDto);
    };
  }
}
