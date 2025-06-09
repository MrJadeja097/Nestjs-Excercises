import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { ResponsePostDto } from '../dto/respopnsePost.dto';
import { GetPost } from '../Post Utils/getPostData';

@Injectable()
export class GetPostByUserId {
  async getPostsByUserId(userId: number): Promise<ResponsePostDto[] | HttpException> {
    try {
      const data: ResponsePostDto[] | HttpException =
        await GetPost<ResponsePostDto[]>(undefined,userId);

      if (data instanceof HttpException) {
        return new HttpException('NOT FOUND ANY DATA.', HttpStatus.NOT_FOUND);
      }
      let postDataByUserId: ResponsePostDto[] = [];
      data.forEach((element) => {
        let postResponses = new ResponsePostDto();

        postResponses.id = element.id;
        postResponses.userId = element.userId;
        postResponses.title = element.title;
        postResponses.body = element.body;

        postDataByUserId.push(postResponses);
      });
      return postDataByUserId;
    } catch (error) {
      return new HttpException('NOT FOUND ANY DATA.', HttpStatus.NOT_FOUND);
    }
  }
}
