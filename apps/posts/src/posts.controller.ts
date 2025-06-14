import {Body,Controller,Get,HttpException,HttpStatus,Param,Post} from '@nestjs/common';
import { PostDto } from './dto/Main Post Dto/posts.dto';
import {ApiCreatedResponse,ApiNotFoundResponse,ApiOkResponse,ApiOperation,ApiTags} from '@nestjs/swagger';
import { GetAllPosts } from './services/get-all-posts.service';
import { ResponsePostDto } from './dto/Response Post Dto/respopnsePost.dto';
import { GetPostById } from './services/get-post-by-id.service';
import { GetPaginetedPostsService } from './services/get-pagineted-posts.service';
import { GetPostByUserId } from './services/get-post-by-user-id.service';
import { CreatePost } from './services/create-post.service';
import { CreatePostResponseDto } from './dto/Response Post Dto/createPostResponse.dto';
import { CreatePostDto } from './dto/Request Post Dto/createPost.dto';
import { UserDto } from 'apps/users/src/dto/user.dto';
import { GetPostsAndUserDataService } from './services/get-posts-and-user-data.service';
import { CONTEXT, Ctx, EventPattern, MessagePattern, Payload, RmqContext } from '@nestjs/microservices';
import { UserResponseDto } from 'apps/users/src/dto/response Dtos/userResponse.dto';
import { RmqService } from '@app/common';

@ApiTags('Posts from JsonPlaceHolder')
@Controller('posts')
export class PostsController {
  constructor(
    private getAllPosts : GetAllPosts,
    private getPostById : GetPostById,
    private getPaginetedPosts : GetPaginetedPostsService,
    private createPost : CreatePost,
    private getPostsAndUserDataService: GetPostsAndUserDataService,
    private rmqService: RmqService,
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

  // @Get('user/:userId')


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

  @MessagePattern('get_user_and_posts')
  async getPostsAndUserData( @Payload() userData: {userResponses:UserResponseDto}, @Ctx() context: RmqContext  ) /*: Promise<{ user: UserDto | HttpException; posts: PostDto[] | HttpException }| HttpException>*/ {
    const response = await this.getPostsAndUserDataService.getPostsAndUserData(userData);
    this.rmqService.ack(context);
    return response;
  }
}