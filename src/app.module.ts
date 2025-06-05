import { Module } from '@nestjs/common';
import { AppService } from './app.service';
import { UserModule } from './user/user.module';
import { TodosModule } from './todos/todos.module';
import { PostsModule } from './posts/posts.module';
import { ConfigModule } from '@nestjs/config';

@Module({
  imports: [ UserModule, TodosModule, PostsModule, ConfigModule.forRoot()],
  providers: [AppService],
})
export class AppModule {}
