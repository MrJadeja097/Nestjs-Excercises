import { Injectable } from '@nestjs/common';
import { PostCreateDto } from './dto/Request Post Dtos/create-post.dto';
import { UpdatePostDto } from './dto/Request Post Dtos/update-post.dto';

@Injectable()
export class PostsService {

  findAll() {
    return `This action returns all posts`;
  }

  findOne(id: number) {
    return `This action returns a #${id} post`;
  }

  update(id: number, updatePostDto: UpdatePostDto) {
    return `This action updates a #${id} post`;
  }

  remove(id: number) {
    return `This action removes a #${id} post`;
  }
}
