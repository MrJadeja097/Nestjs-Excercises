import { Controller, Get, Param, ParseIntPipe } from '@nestjs/common';
import { PostsService } from './posts.service';
import { UserService } from 'src/user/user.service';
import { Post, User } from 'src/interfaces';

@Controller('posts')
export class PostsController {
  constructor(
    private posts: PostsService,
    private users: UserService,
  ) {}

  @Get('all')
  getAllPosts() {
    return this.posts.getAllPosts();
  }

  @Get(':id')
  getPostsById(@Param('id' ,ParseIntPipe) id: number) {
    return this.posts.getPostsById(id);
  }

  @Get('user/:userId')
  async getPostsAndUserData(@Param('userId') userId: number,): Promise<[User | Error, Post[] | Error] | Error> {
    try {
        const specificUserData = await this.users.userById(userId);
      
        // We can do this  - The Filter way
    //   const allPosts = await this.posts.getAllPosts();
    //   if (allPosts instanceof Error || specificUserData instanceof Error) {
    //     return new Error('Error while fetching Data.');
    //   }
    // const postsOfSpecificUser: Post[] = allPosts.filter((ele) => ele.userId == userId);

      // Or We can do following
      const postsOfSpecificUser : Post[] | Error= await this.posts.getAllPosts(userId);


      return [specificUserData, postsOfSpecificUser];
    } catch (error) {
      return error;
    }
  }


}
