import { Controller, Get, Param } from '@nestjs/common';
import { PostsService } from './posts.service';
import { UserService } from 'src/user/user.service';

@Controller('posts')
export class PostsController {

    constructor(private posts:PostsService, private users:UserService) {}

    @Get('all')
    getAllPosts(){
        return this.posts.getAllPosts();
    }

    @Get(":id")
    getPostsById(@Param('id') id:number){
        return this.posts.getPostsById(id);
    }

    @Get('user/:userId')
    async getPostsAndUserData(@Param('userId') userId: number){
        const allPosts = await this.posts.getAllPosts();
        const specificUserData = await this.users.userById(userId);

        const postsOfSpecificUser = allPosts.filter(ele => ele.userId == userId)
        return [specificUserData, postsOfSpecificUser];
    }
}