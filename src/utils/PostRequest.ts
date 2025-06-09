import { HttpException, HttpStatus } from '@nestjs/common';

export async function PostRequest<T, V>(
  url: string,
  bodyObject: V,
): Promise<T | HttpException> {
  try {
    const response = await fetch(url, {
      method: 'Post',
      body: JSON.stringify(bodyObject),
    });

    if (!response.ok) {
      return new HttpException('NOT FOUND ANY DATA.', HttpStatus.NOT_FOUND);
    }

    const data: Promise<T> = await response.json();
    return data;
  } catch (error) {
    return new HttpException('NOT FOUND ANY DATA.', HttpStatus.NOT_FOUND);
  }
}
