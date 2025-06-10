import { Module } from '@nestjs/common';
import { UserModule } from './user/user.module';
import { TodosModule } from './todos/todos.module';
import { PostsModule } from './posts/posts.module';
import { ConfigModule } from '@nestjs/config';
import { AutomapperModule } from '@automapper/nestjs';
import { classes } from '@automapper/classes';

@Module({
  imports: [
         AutomapperModule.forRoot({
           strategyInitializer: classes(),
         }),
       UserModule, TodosModule, PostsModule, ConfigModule.forRoot()],
  providers: [],
})
export class AppModule {}
