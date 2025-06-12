import { Module } from '@nestjs/common';
import { PostsService } from './posts.service';
import { PostsController } from './posts.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Posts } from './entities/posts.entity';
import { CreatePostService } from './services/create-post.service';
import { UsersModule } from 'src/users/users.module';
import { User } from 'src/users/entities/user.entity';
import { AutoMapperProfile } from 'src/utils/autoMappingHelper.util';
import { GetAllPostsService } from './services/get-all-posts.service';
import { GetPostByIdService } from './services/get-post-by-id.service';
import { UpdatePostService } from './services/update-post.service';

@Module({
    imports: [TypeOrmModule.forFeature([User, Posts]), UsersModule],
  controllers: [PostsController],
  providers: [PostsService, CreatePostService, AutoMapperProfile, GetAllPostsService, GetPostByIdService, UpdatePostService],
})
export class PostsModule {}
