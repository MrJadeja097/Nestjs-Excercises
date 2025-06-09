import { HttpException, HttpStatus } from '@nestjs/common';

export  async function GetRequestUsers<T>(
    id?: number,
    page?: number,
    limit?: number,
  ): Promise<T | HttpException> {
    try {
      let url: string = 'https://jsonplaceholder.typicode.com/users';

      if (id) {
        url += `/${id}`;
      }
      if (page) {
        url += `?_page=${page}&_limit=${limit}`;
      }
      const getPostsResponse = await fetch(url, { method: 'Get' });
      if (!getPostsResponse.ok) {
        return new HttpException('NOT FOUND ANY DATA.', HttpStatus.NOT_FOUND);
      }
      const data: Promise<T> = await getPostsResponse.json();
      return data;
    } catch (error) {
      return new HttpException('NOT FOUND ANY DATA.', HttpStatus.NOT_FOUND);
    }
  }