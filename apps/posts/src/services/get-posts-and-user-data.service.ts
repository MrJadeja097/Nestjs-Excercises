import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { ResponsePostDto } from '../dto/Response Post Dto/respopnsePost.dto';
import { UserResponseDto } from 'apps/users/src/dto/response Dtos/userResponse.dto';
import { GetPostByUserId } from './get-post-by-user-id.service';

@Injectable()
export class GetPostsAndUserDataService {
  constructor(private readonly getPostByUserId: GetPostByUserId) {}
  async getPostsAndUserData(userData: { userResponses: UserResponseDto }) {
    try {
      const userId: number = userData.userResponses.id;
      const postsOfSpecificUser: ResponsePostDto[] | HttpException =
        await this.getPostByUserId.getPostsByUserId(userId);

      if (postsOfSpecificUser instanceof HttpException) {
        return new HttpException('NOT FOUND ANY DATA.', HttpStatus.NOT_FOUND);
      }
      return { user: userData, posts: postsOfSpecificUser };
    } catch (error) {
      return new HttpException('NOT FOUND ANY DATA.', HttpStatus.NOT_FOUND);
    }
  }
}
