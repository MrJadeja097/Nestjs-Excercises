import { HttpException, HttpStatus } from "@nestjs/common";

export async function PostRequestUsers<T, V>(
  bodyObject: V,
): Promise<T | HttpException> {
  try {
    const response = await fetch('https://jsonplaceholder.typicode.com/users', {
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