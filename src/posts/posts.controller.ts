import {Body,Controller,Get,HttpException,HttpStatus,Param,ParseIntPipe,Post} from '@nestjs/common';
import { PostsService } from './posts.service';
import { UserService } from 'src/user/user.service';
import { PostDto } from './dto/posts.dto';
import { UserDto } from 'src/user/dto/user.dto';
import {ApiCreatedResponse,ApiNotFoundResponse,ApiOkResponse,ApiOperation,ApiTags} from '@nestjs/swagger';

@ApiTags('Posts from JsonPlaceHolder')
@Controller('posts')
export class PostsController {
  constructor(
    private posts: PostsService,
    private users: UserService,
  ) {}

  @Get('all')
  // @ApiTags("All Posts")
  @ApiOkResponse({ description: 'All posts fetched successfully.' })
  @ApiNotFoundResponse({ description: 'Post data not found.' })
  getAllPosts(): Promise<PostDto[] | HttpException> {
    return this.posts.getAllPosts();
  }

  @Get('/:id')
  @ApiOkResponse({description: 'Post from respected id fetched successfully.'})
  @ApiNotFoundResponse({ description: 'Post data not found.' })
  getPostsById(
    @Param('id', ParseIntPipe) id: number,
  ): Promise<PostDto | HttpException> {
    return this.posts.getPostsById(id);
  }

  @Get('user/:userId')
  @ApiOkResponse({description: 'Post from respected id fetched successfully.'})
  @ApiNotFoundResponse({ description: 'Post data not found.' })
  async getPostsAndUserData(
    @Param('userId') userId: number,
  ): Promise<{ user: UserDto | HttpException; posts: PostDto[] | HttpException }| HttpException> {
    try {
      const specificUserData: HttpException | UserDto =
        await this.users.userById(userId);

      // We can do this  - The Filter way
      //   const allPosts = await this.posts.getAllPosts();
      //   if (allPosts instanceof Error || specificUserData instanceof Error) {
      //     return new Error('Error while fetching Data.');
      //   }
      // const postsOfSpecificUser: Post[] = allPosts.filter((ele) => ele.userId == userId);

      // Or We can do following

      const postsOfSpecificUser: PostDto[] | HttpException =
        await this.posts.getAllPosts(userId);

      return { user: specificUserData, posts: postsOfSpecificUser };
    } catch (error) {
      return new HttpException('NOT FOUND ANY DATA.', HttpStatus.NOT_FOUND);
    }
  }

  @Post('add')
  @ApiCreatedResponse({ description: 'Post added successfully.' })
  @ApiOperation({summary: "Add the post through this api", description: `
      Add post in database through this APi.
      
      ## Required Fields 
      - User Id => Integer
      - Post Id => Integer
      - Post Title => Title of the Post you want to give.
      - Post Body => The main content of a Post the you want to give.

    `})
  @ApiNotFoundResponse({description: 'Error while adding the post./ Validation Error.'})
  createPost(
    @Body() postDto: PostDto,
  ): Promise<{ id: number; message: string } | HttpException> {
    return this.posts.createPost(postDto);
  }

  @Get('pagination/:page/:limit')
  @ApiOkResponse({
    description: 'Post from respected id fetched successfully with pagination.',
  })
  @ApiNotFoundResponse({ description: 'Post data not found.' })
  @ApiOperation({
    summary: 'This api will fetch posts from JsonPlaceHolder with pagination.',
    description: 'Retrives posts with pagination. You make a api request with www.localhost:5000/pagination/_page-number/_limit.  _page-number => the page you want to go/see.  _limit => the number of records per page.',
  })
  // getPaginetedPosts(@Query('page') page:string, @Query('limit') limit:string){
  getPaginetedPosts(
    @Param('page', ParseIntPipe) page: number,
    @Param('limit', ParseIntPipe) limit: number,
  ): Promise<HttpException | PostDto[]> {
    return this.posts.getPaginetedPosts(page, limit);
  }
}