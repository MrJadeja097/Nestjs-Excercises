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
        const data = await allPostFilteredbyUserId.json();
      if (Object.keys(data).length == 0) {
        throw new Error('NOT FOUND ANY USER.');
      }
      return data;
      } else {
        const allPosts = await fetch(
          'https://jsonplaceholder.typicode.com/posts',
          { method: 'Get' },
        );
        const data = await allPosts.json();
      if (Object.keys(data).length == 0) {
        throw new Error('NOT FOUND ANY DATA.');
      }
      return data;
      }
    } catch (error) {
      return error ? error : new Error("Can not get any data.")
    }
  }

  async getPostsById(id: number): Promise<Post | Error> {
    try {
      const postById = await fetch(
        `https://jsonplaceholder.typicode.com/posts/${id}`,
        { method: 'Get' },
      );
      const data = await postById.json();
      if (Object.keys(data).length == 0) {
        throw new Error('NOT FOUND ANY DATA.');
      }
      return data;
    } catch (error) {
      return error ? error : new Error("Can not get any data.")
    }
  }
}
