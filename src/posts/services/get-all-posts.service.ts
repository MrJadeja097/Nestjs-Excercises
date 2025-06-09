import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { ResponsePostDto } from '../dto/respopnsePost.dto';
import { GetPost } from '../Post Utils/getPostData';


@Injectable()
export class GetAllPosts {
  async getAllPosts(): Promise<ResponsePostDto[] | HttpException> {
    try {
      const data: ResponsePostDto[] | HttpException =
        await GetPost<ResponsePostDto[]>();

      if (data instanceof HttpException) {
        return new HttpException('NOT FOUND ANY DATA.', HttpStatus.NOT_FOUND);
      }
      let allPostData: ResponsePostDto[] = [];
      data.forEach((element) => {
        let postResponses = new ResponsePostDto();

        postResponses.id = element.id;
        postResponses.userId = element.userId;
        postResponses.title = element.title;
        postResponses.body = element.body;

        allPostData.push(postResponses);
      });
      return allPostData;
    } catch (error) {
      return new HttpException('NOT FOUND ANY DATA.', HttpStatus.NOT_FOUND);
    }
  }
}
