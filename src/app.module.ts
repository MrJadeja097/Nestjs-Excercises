import { Module } from '@nestjs/common';
import { UsersModule } from './users/users.module';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AppDataSource } from './config/typeormConfig';
import { AutomapperModule } from '@automapper/nestjs';
import { classes } from '@automapper/classes';
import { PostsModule } from './posts/posts.module';


@Module({
  imports: [
    ConfigModule.forRoot(),
    TypeOrmModule.forRoot(AppDataSource.options),
    AutomapperModule.forRoot({
           strategyInitializer: classes(),
         }),
    UsersModule,
    PostsModule,
  ],
})
export class AppModule {}
