import {
  HttpException,
  HttpStatus,
  Inject,
  Injectable,
  NotFoundException,
  UnauthorizedException,
} from '@nestjs/common';
import { getMapperToken } from '@automapper/nestjs';
import { Mapper } from '@automapper/core';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from 'src/users/entities/user.entity';
import { UserMainDto } from 'src/users/dto/Main User Dto/UserMain.dto';
import { UserResponseDto } from 'src/users/dto/Response User Dto/UserResponse.dto';
import { UpdateUserDto } from 'src/users/dto/Request User Dto/update-user.dto';
import { CreateUserDto } from 'src/users/dto/Request User Dto/create-user.dto';
import { UpdatePostDto } from '../dto/Request Post Dtos/update-post.dto';
import { Posts } from '../entities/posts.entity';
import { PostsMainDto } from '../dto/Main Post Dtos/PostsMain.dto';
import { PostResponseDto } from '../dto/Response Post Dtos/PostResponse.dto';
import { PostCreateDto } from '../dto/Request Post Dtos/create-post.dto';

@Injectable()
export class UpdatePostService {
  constructor(
    @Inject(getMapperToken()) private mapper: Mapper,
    @InjectRepository(Posts) private postsRepository: Repository<Posts>,
    @InjectRepository(User) private userRepository: Repository<User>,
  ) {}

  async update(userId: number, id: number, updatePostDto: UpdatePostDto) {
    // let findUser = await this.userRepository.findOne({
    //   where: { id: userId },
    // });
    // if (!findUser) {
    //   return new NotFoundException(`No User found on Id: ${userId}`);
    // }
    // const user = this.mapper.map(findUser, UserMainDto, UserResponseDto);

    // let response = await this.postsRepository.findOne({ where: { id } });
    // if (!response) {
    //   return new NotFoundException();
    // }    

    // let oldPostData = this.mapper.map(response, PostsMainDto, PostResponseDto);
    
    // if (user.id !== oldPostData.userId) {
    //   // return new HttpException("", HttpStatus.UNAUTHORIZED)
    //   return new UnauthorizedException(
    //     `The User at Id: ${userId} is not the owner of the Post at Id: ${id}`,
    //   );
    // }
    // const updatePostDtoMap =  this.mapper.map(updatePostDto, PostsMainDto, PostCreateDto);

    // return await this.postsRepository
    //   .createQueryBuilder()
    //   .update(Posts)
    //   .set(updatePostDtoMap)
    //   .where('id = :id', { id: id })
    //   .execute();
  }
}
