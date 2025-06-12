import { Inject, Injectable, NotFoundException, Post } from '@nestjs/common';
import { getMapperToken } from '@automapper/nestjs';
import { Mapper } from '@automapper/core';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Posts } from '../entities/posts.entity';
import { PostsMainDto } from '../dto/Main Post Dtos/PostsMain.dto';
import { PostResponseDto } from '../dto/Response Post Dtos/PostResponse.dto';
import { User } from 'src/users/entities/user.entity';

@Injectable()
export class GetAllPostsService {
  constructor(
    @Inject(getMapperToken()) private mapper: Mapper,
    @InjectRepository(Posts) private postsRepository: Repository<Posts>,
    @InjectRepository(User) private userRepository: Repository<User>,
  ) {}

  async findAll() {
    const response =await this.postsRepository.find({relations: ['userId']});
    //   const response = await this.postsRepository
    // .createQueryBuilder('post')
    // .select(['*'])
    // // .where('post.id = :id', { id })
    // .getMany();

    if (!response) {
        return new NotFoundException()
    }
    console.log("Before map============",response);
response.forEach((post) => {
  if (post.userId) {
    // post.userId = post.userId.id
  }
})
    
    const allPosts = this.mapper.mapArray(response, PostsMainDto, PostResponseDto)
    // console.log("Before map============",allPosts); 
    // const postRessponseDtos;
    return allPosts;
  }

//   async findAll() {
//   const response = await this.postsRepository.find({ relations: ['user'] });

//   // Check if response is empty
//   if (!response || response.length === 0) {
//     throw new NotFoundException('No posts found'); // Use throw instead of return for exceptions
//   }

//   console.log("Before mapping============", response);

  // Map the response to PostResponseDto
  // const postResponseDtos = response.map(post => {
  //   const postResponseDto = new PostResponseDto();
  //   postResponseDto.id = post.id;
  //   postResponseDto.userId = post.user.id; // Safely access user id
  //   postResponseDto.title = post.title;
  //   postResponseDto.body = post.body;
  //   postResponseDto.createdAt = post.createdAt;
  //   postResponseDto.updatedAt = post.updatedAt;
  //   return postResponseDto;
  // });

//   // console.log("After mapping============", postResponseDtos);
  
//   return response; // Return the mapped DTOs
// }

}