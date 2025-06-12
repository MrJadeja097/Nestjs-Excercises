import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { getMapperToken } from '@automapper/nestjs';
import { Mapper } from '@automapper/core';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Posts } from '../entities/posts.entity';
import { PostsMainDto } from '../dto/Main Post Dtos/PostsMain.dto';
import { PostResponseDto } from '../dto/Response Post Dtos/PostResponse.dto';

@Injectable()
export class GetPostByIdService {
  constructor(
    @Inject(getMapperToken()) private mapper: Mapper,
    @InjectRepository(Posts) private postsRepository: Repository<Posts>,
  ) {}

  async findOne(id: number) {
    // const response = await this.postsRepository.findOne({where: { id}, relations: ['userId']});
    const response = await this.postsRepository
    .createQueryBuilder('post')
    .select(['*'])
    .where('post.id = :id', { id })
    .getRawOne();
    if (!response) {
      return new NotFoundException();
    }
    
    console.log(response);
    const post = this.mapper.map(response, PostsMainDto, PostResponseDto);
    return post;
  }
}
