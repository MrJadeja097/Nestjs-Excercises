import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
} from '@nestjs/common';
import { PostsService } from './posts.service';
import { UpdatePostDto } from './dto/Request Post Dtos/update-post.dto';
import { CreatePostService } from './services/create-post.service';
import { PostCreateDto } from './dto/Request Post Dtos/create-post.dto';
import { GetAllPostsService } from './services/get-all-posts.service';
import { GetPostByIdService } from './services/get-post-by-id.service';
import { UpdatePostService } from './services/update-post.service';

@Controller('posts')
export class PostsController {
  constructor(
    private readonly postsService: PostsService,
    private readonly createPostService: CreatePostService,
    private readonly getAllPostsService: GetAllPostsService,
    private readonly getPostByIdService: GetPostByIdService,
    private readonly updatePostService: UpdatePostService,
  ) {}

  @Post('addPost/:id')
  create(@Param('id') id: number, @Body() createPostDto: PostCreateDto) {
    return this.createPostService.create(id, createPostDto);
  }

  @Get('all')
  findAll() {
    return this.getAllPostsService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.getPostByIdService.findOne(+id);
  }

  @Patch(':userId/:id')
  update(
    @Param('userId') userId: string,
    @Param('id') id: string,
    @Body() updatePostDto: UpdatePostDto,
  ) {
    return this.updatePostService.update(+userId, +id, updatePostDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.postsService.remove(+id);
  }
}
