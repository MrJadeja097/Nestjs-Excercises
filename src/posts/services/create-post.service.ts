import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { getMapperToken } from '@automapper/nestjs';
import { Mapper } from '@automapper/core';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Posts } from '../entities/posts.entity';
import { PostsMainDto } from '../dto/Main Post Dtos/PostsMain.dto';
import { User } from 'src/users/entities/user.entity';
import { UserMainDto } from 'src/users/dto/Main User Dto/UserMain.dto';
import { UserResponseDto } from 'src/users/dto/Response User Dto/UserResponse.dto';
import { PostCreateDto } from '../dto/Request Post Dtos/create-post.dto';


@Injectable()
export class CreatePostService {
  constructor(
    @Inject(getMapperToken()) private mapper: Mapper,
    @InjectRepository(Posts) private postsRepository: Repository<Posts>,
    @InjectRepository(User) private userRepository: Repository<User>,
  ) {}

  async create(userId: number, createPostDto: PostCreateDto) {
    const response = await this.userRepository.findOne({
      where: { id: userId },
    });
    if (!response) {
      return new NotFoundException(`No User found on Id: ${userId}`);
    }

    // const user = this.mapper.map(response, UserMainDto, UserResponseDto);
    // const mapCreatePostDto = this.mapper.map(
    //   createPostDto,
    //   PostsMainDto,
    //   PostCreateDto,
    // );
    // mapCreatePostDto.userId = user;
    // const post = this.postsRepository.create(mapCreatePostDto);

    // return this.postsRepository.save(post);
  }
}
