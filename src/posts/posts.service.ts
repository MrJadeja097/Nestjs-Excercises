import { Injectable } from '@nestjs/common';
import { Post } from 'src/interfaces';

@Injectable()
export class PostsService {
  async getAllPosts(userId?: number): Promise<Post[] | Error> {
    try {
      if (userId) {
        const allPostFilteredbyUserId = await fetch(
          `https://jsonplaceholder.typicode.com/posts?userId=${userId}`,
          { method: 'Get' },
        );
        return allPostFilteredbyUserId.json();
      } else {
        const allPosts = await fetch(
          'https://jsonplaceholder.typicode.com/posts',
          { method: 'Get' },
        );
        return allPosts.json();
      }
    } catch (error) {
      return error;
    }
  }

  async getPostsById(id: number): Promise<Post | Error> {
    try {
      const postById = await fetch(
        `https://jsonplaceholder.typicode.com/posts/${id}`,
        { method: 'Get' },
      );
      return postById.json();
    } catch (error) {
      return error;
    }
  }
}
