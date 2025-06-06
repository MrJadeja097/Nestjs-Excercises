import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { PostDto } from './dto/posts.dto';

@Injectable()
export class PostsService {
  async getAllPosts(userId?: number): Promise<PostDto[] | HttpException> {
    try {
      if (userId) {
        const allPostFilteredbyUserId = await fetch(
          `https://jsonplaceholder.typicode.com/posts?userId=${userId}`,
          { method: 'Get' },
        );
        const data = await allPostFilteredbyUserId.json();
        if (Object.keys(data).length == 0) {
          return new HttpException('NOT FOUND ANY DATA.', HttpStatus.NOT_FOUND);
        }
        return data;
      } else {
        const allPosts = await fetch(
          'https://jsonplaceholder.typicode.com/posts',
          { method: 'Get' },
        );
        const data = await allPosts.json();
        if (Object.keys(data).length == 0) {
          return new HttpException('NOT FOUND ANY DATA.', HttpStatus.NOT_FOUND);
        }
        return data;
      }
    } catch (error) {
      return new HttpException('NOT FOUND ANY DATA.', HttpStatus.NOT_FOUND);
    }
  }

  async getPostsById(id: number): Promise<PostDto | HttpException> {
    try {
      const postById = await fetch(
        `https://jsonplaceholder.typicode.com/posts/${id}`,
        { method: 'Get' },
      );
      const data = await postById.json();
      if (Object.keys(data).length == 0) {
        return new HttpException('NOT FOUND ANY DATA.', HttpStatus.NOT_FOUND);
      }
      return data;
    } catch (error) {
      return new HttpException('NOT FOUND ANY DATA.', HttpStatus.NOT_FOUND);
    }
  }

  async createPost(
    postDto: PostDto,
  ): Promise<{ id: number; message: string } | HttpException> {
    try {
      const postById = await fetch(
        `https://jsonplaceholder.typicode.com/posts/`,
        { method: 'Post', body: JSON.stringify(postDto) },
      );
      const data: { id: number; message: string } = await postById.json();

      if (Object.keys(data).length == 0) {
        return new HttpException(
          'Error while creating post.',
          HttpStatus.NOT_FOUND,
        );
      }

      data['message'] = 'Post Created Successfully.';
      return data;
    } catch (error) {
      return new HttpException(
        'Error while creating post.',
        HttpStatus.NOT_FOUND,
      );
    }
  }

  async getPaginetedPosts(page : number, limit : number) : Promise<PostDto[] | HttpException > {
    try {
      const postById = await fetch(
        `https://jsonplaceholder.typicode.com/posts?_page=${page}&_limit=${limit}`,
        { method: 'Get' },
      );
      const data = await postById.json();
      if (Object.keys(data).length == 0) {
        return new HttpException('NOT FOUND ANY DATA.', HttpStatus.NOT_FOUND);
      }
      return data;
    } catch (error) {
      return new HttpException('NOT FOUND ANY DATA.', HttpStatus.NOT_FOUND);
    }
  }
}
