import { HttpException, HttpStatus } from '@nestjs/common';

export  async function GetPost<T>(
    id?: number,
    userId?: number,
    page?: number,
    limit?: number,
  ): Promise<T | HttpException> {
    try {
      let url: string = 'https://jsonplaceholder.typicode.com/posts';

      if (id) {
        url += `/${id}`;
      }
      if (userId) {
        url += `?userId=${userId}`;
      }
      if (page) {
        url += `?_page=${page}&_limit=${limit}`;
      }
      
      const getPostsResponse = await fetch(url, { method: 'Get' });
      if (!getPostsResponse.ok) {
        return new HttpException('NOT FOUND ANY DATA.', HttpStatus.NOT_FOUND);
      }
      const data: Promise<T> = await getPostsResponse.json();

      if (Object.keys(data).length == 0) {
        return new HttpException('NOT FOUND ANY DATA.', HttpStatus.NOT_FOUND);
      }
      
      return data;
    } catch (error) {
      return new HttpException('NOT FOUND ANY DATA.', HttpStatus.NOT_FOUND);
    }
  }