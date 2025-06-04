import { Injectable } from '@nestjs/common';

@Injectable()
export class PostsService {
  async getAllPosts() {
    try {
      const allPosts = await fetch('https://jsonplaceholder.typicode.com/posts',{ method: 'Get' });
      return allPosts.json();
    } catch (error) {
      return error;
    }
  }

  async getPostsById(id: number) {
    try {
      const postById = await fetch(`https://jsonplaceholder.typicode.com/posts/${id}`,{ method: 'Get' });
      return postById.json();
    } catch (error) {
      return error;
    }
  }
}
