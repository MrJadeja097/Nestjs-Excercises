import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { ResponsePostDto } from '../dto/respopnsePost.dto';

@Injectable()
export class CreatePostServiceTsService {
      async getAllPosts(userId?: number): Promise<ResponsePostDto[] | HttpException> {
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
}
