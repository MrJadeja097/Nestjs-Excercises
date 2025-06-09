import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { ResponsePostDto } from '../dto/respopnsePost.dto';
import { GetPost } from '../Post Utils/getPostData';

@Injectable()
export class GetPaginetedPostsService {
  async getPaginatedPosts(
    page: number,
    limit: number,
  ): Promise<ResponsePostDto[] | HttpException> {
    try {
      const data: ResponsePostDto[] | HttpException = await GetPost<ResponsePostDto[]>(undefined, undefined, page, limit);

      if (data instanceof HttpException) {
        return new HttpException('NOT FOUND ANY DATA.', HttpStatus.NOT_FOUND);
      }
      let paginatedPostData: ResponsePostDto[] = [];
      data.forEach((element) => {
        let postResponses = new ResponsePostDto();

        postResponses.id = element.id;
        postResponses.userId = element.userId;
        postResponses.title = element.title;
        postResponses.body = element.body;

        paginatedPostData.push(postResponses);
      });
      return paginatedPostData;
    } catch (error) {
      return new HttpException('NOT FOUND ANY DATA.', HttpStatus.NOT_FOUND);
    }
  }
}
