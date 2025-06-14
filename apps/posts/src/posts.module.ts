import { Module } from '@nestjs/common';
import { PostsController } from './posts.controller';
import { RabbitMQModule } from '@app/common';
import { ConfigModule } from '@nestjs/config';
import * as Joi from 'joi';
import { AutoMapperProfile } from './profile/post.profile';
import { CreatePost } from './services/create-post.service';
import { GetAllPosts } from './services/get-all-posts.service';
import { GetPaginetedPostsService } from './services/get-pagineted-posts.service';
import { GetPostById } from './services/get-post-by-id.service';
import { GetPostByUserId } from './services/get-post-by-user-id.service';
import { AutomapperModule } from '@automapper/nestjs';
import { classes } from '@automapper/classes';
import { GetPostsAndUserDataService } from './services/get-posts-and-user-data.service';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      validationSchema: Joi.object({
        RABBIT_MQ_URL: Joi.string().required(),
        RABBIT_MQ_POSTS_QUEUE: Joi.string().required(),
      }),
    }),
    AutomapperModule.forRoot({
      strategyInitializer: classes(),
    }),RabbitMQModule
  ],
  providers: [
    AutoMapperProfile,
    CreatePost,
    GetAllPosts,
    GetPostById,
    GetPaginetedPostsService,
    GetPostByUserId,
    GetPostsAndUserDataService,
  ],
  controllers: [PostsController],
})
export class PostsModule {}
