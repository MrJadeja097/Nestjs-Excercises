import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { CreatePostDto } from '../dto/createPost.dto';
import { CreatePostResponseDto } from '../dto/createPostResponse.dto';
import { sendPostRequest } from '../Post Utils/PostRequestPosts';

@Injectable()
export class CreatePost {
  async createPost(createPostBody: CreatePostDto) {
    try {
      let createPostBodyMap = new CreatePostDto();
      createPostBodyMap.id = createPostBody.id;
      createPostBodyMap.userId = createPostBody.userId;
      createPostBodyMap.title = createPostBody.title;
      createPostBodyMap.body = createPostBody.body;

      const data: CreatePostResponseDto | HttpException = await sendPostRequest<
        CreatePostResponseDto,
        CreatePostDto
      >(createPostBodyMap);

      if (data instanceof HttpException) {
        return new HttpException(
          'Error while creating Post.',
          HttpStatus.BAD_REQUEST,
        );
      }

      data['message'] = 'Post Created Successfully.';

      const createPostResponse = new CreatePostResponseDto();
      createPostResponse.id = data.id;
      createPostResponse.message = data.message;

      return createPostResponse;
    } catch (error) {
      return new HttpException(
        'Error while creating Post.',
        HttpStatus.BAD_REQUEST,
      );
    }
  }
}
