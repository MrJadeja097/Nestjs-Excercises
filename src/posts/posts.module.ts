import { Module } from '@nestjs/common';
import { PostsService } from './posts.service';
import { PostsController } from './posts.controller';
import { UserModule } from 'src/user/user.module';
import { CreatePostServiceTsService } from './services/create-post.service.ts.service';
import { GetAllPostsServiceTsService } from './services/get-all-posts.service.ts.service';
import { GetPostByIdServiceTsService } from './services/get-post-by-id.service.ts.service';

@Module({
  imports : [UserModule],
  providers: [PostsService, CreatePostServiceTsService, GetAllPostsServiceTsService, GetPostByIdServiceTsService],
  controllers: [PostsController]
})
export class PostsModule {}