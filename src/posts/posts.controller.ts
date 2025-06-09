import {Body,Controller,Get,HttpException,HttpStatus,Param,Post} from '@nestjs/common';
import { PostDto } from './dto/posts.dto';
import { UserDto } from 'src/user/dto/user.dto';
import {ApiCreatedResponse,ApiNotFoundResponse,ApiOkResponse,ApiOperation,ApiTags} from '@nestjs/swagger';
import { GetAllPosts } from './services/get-all-posts.service';
import { ResponsePostDto } from './dto/respopnsePost.dto';
import { GetPostById } from './services/get-post-by-id.service';
import { GetPaginetedPostsService } from './services/get-pagineted-posts.service';
import { GetPostByUserId } from './services/get-post-by-user-id.service';
import { CreatePost } from './services/create-post.service';
import { CreatePostResponseDto } from './dto/createPostResponse.dto';
import { CreatePostDto } from './dto/createPost.dto';
import { GetUserByIdService } from 'src/user/services/get-user-by-id.service';

@ApiTags('Posts from JsonPlaceHolder')
@Controller('posts')
export class PostsController {
  constructor(
    private getAllPosts : GetAllPosts,
    private getPostById : GetPostById,
    private getPostByUserId : GetPostByUserId,
    private getPaginetedPosts : GetPaginetedPostsService,
    private createPost : CreatePost,
    private users: GetUserByIdService,
  ) {}

  @Get('all')
  // @ApiTags("All Posts")
  @ApiOkResponse({ description: 'All posts fetched successfully.' })
  @ApiNotFoundResponse({ description: 'Post data not found.' })
  AllPosts(): Promise<ResponsePostDto[] | HttpException> {
    return this.getAllPosts.getAllPosts()
  }

  @Get('/:id')
  @ApiOkResponse({description: 'Post from respected id fetched successfully.'})
  @ApiNotFoundResponse({ description: 'Post data not found.' })
  getPostsById(
    @Param('id') id: number,
  ): Promise<PostDto | HttpException> {
    return this.getPostById.getPostsByUserId(id);
  }

  @Get('user/:userId')
  @ApiOkResponse({description: 'Post from respected id fetched successfully.'})
  @ApiNotFoundResponse({ description: 'Post data not found.' })
  async getPostsAndUserData(
    @Param('userId') userId: number,
  ): Promise<{ user: UserDto | HttpException; posts: PostDto[] | HttpException }| HttpException> {
    try {
      const specificUserData: HttpException | UserDto =
        await this.users.getUserById(userId);

      const postsOfSpecificUser: ResponsePostDto[] | HttpException =
        await this.getPostByUserId.getPostsByUserId(userId)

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
  createNewPost(
    @Body() postDto: CreatePostDto,
  ): Promise<CreatePostResponseDto| HttpException> {
    return this.createPost.createPost(postDto);
  }

  @Get('/:page/:limit')
  @ApiOkResponse({description: 'Post from respected id fetched successfully with pagination.'})
  @ApiNotFoundResponse({ description: 'Post data not found.' })
  @ApiOperation({
    summary: 'This api will fetch posts from JsonPlaceHolder with pagination.',
    description: 'Retrives posts with pagination. You make a api request with www.localhost:5000/_page-number/_limit.  _page-number => the page you want to go/see.  _limit => the number of records per page.',
  })
  // getPaginetedPosts(@Query('page') page:string, @Query('limit') limit:string){
  paginetedPosts(
    @Param('page') page: number,
    @Param('limit') limit: number,
  ): Promise<HttpException | ResponsePostDto[]> {
    return this.getPaginetedPosts.getPaginatedPosts(page, limit);
  }
}