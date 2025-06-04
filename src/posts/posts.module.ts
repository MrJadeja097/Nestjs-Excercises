import { Module } from '@nestjs/common';
import { PostsService } from './posts.service';
import { PostsController } from './posts.controller';
import { UserService } from 'src/user/user.service';

@Module({
  providers: [PostsService, UserService],
  controllers: [PostsController]
})
export class PostsModule {}
