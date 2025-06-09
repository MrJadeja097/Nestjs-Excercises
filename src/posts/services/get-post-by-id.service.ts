import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { ResponsePostDto } from '../dto/respopnsePost.dto';
import { GetPost } from '../Post Utils/getPostData';

@Injectable()
export class GetPostById {
  async getPostsByUserId(
    id: number,
  ): Promise<ResponsePostDto | HttpException> {
    try {
      const data: ResponsePostDto | HttpException =
        await GetPost<ResponsePostDto>(id);

      if (data instanceof HttpException) {
        return new HttpException('NOT FOUND ANY DATA.', HttpStatus.NOT_FOUND);
      }

        let postResponses = new ResponsePostDto();

        postResponses.id = data.id;
        postResponses.userId = data.userId;
        postResponses.title = data.title;
        postResponses.body = data.body;

      return postResponses;
    } catch (error) {
      return new HttpException('NOT FOUND ANY DATA.', HttpStatus.NOT_FOUND);
    }
  }
}