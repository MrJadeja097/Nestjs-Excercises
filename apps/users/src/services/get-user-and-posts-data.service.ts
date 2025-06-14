import { HttpException, HttpStatus, Inject, Injectable } from '@nestjs/common';
import { UserResponseDto } from '../dto/response Dtos/userResponse.dto';
import { UserDto } from '../dto/user.dto';
import { GetRequestUsers } from '../utils/GetRequesrUsers';
import { Mapper } from '@automapper/core';
import { getMapperToken } from '@automapper/nestjs';
import { ClientProxy } from '@nestjs/microservices';

@Injectable()
export class GetUserAndServiceDataService {
  constructor(
    @Inject(getMapperToken()) private mapper: Mapper,
    @Inject('POSTS') private postsClient: ClientProxy,
  ) {}

  async getUserAndPostsData(userId: number) {
      
      try {
          const data: UserResponseDto | HttpException =
          await GetRequestUsers<UserResponseDto>(userId);
          
          if (data instanceof HttpException) {
              return new HttpException('NOT FOUND ANY DATA.', HttpStatus.NOT_FOUND);
            }
            let userResponses = this.mapper.map(data, UserDto, UserResponseDto);
            const response = await this.postsClient.send('get_user_and_posts', {userResponses}).toPromise();

      return response;
    } catch (error) {
      return new HttpException('NOT FOUND ANY DATA.', HttpStatus.NOT_FOUND);
    }
  }
}
