import { HttpException, HttpStatus } from '@nestjs/common';

export  async function GetRequest<T>(
    url: string
  ): Promise<T | HttpException> {
    try {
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