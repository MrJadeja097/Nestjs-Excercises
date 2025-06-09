import { Module } from '@nestjs/common';
import { PostsController } from './posts.controller';
import { UserModule } from 'src/user/user.module';
import { CreatePost } from './services/create-post.service';
import { GetAllPosts } from './services/get-all-posts.service';
import { GetPostById } from './services/get-post-by-id.service';
import { GetPaginetedPostsService } from './services/get-pagineted-posts.service';
import { GetPostByUserId } from './services/get-post-by-user-id.service';

@Module({
  imports : [UserModule],
  providers: [ CreatePost, GetAllPosts, GetPostById, GetPaginetedPostsService, GetPostByUserId],
  controllers: [PostsController]
})
export class PostsModule {}