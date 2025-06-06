import { IsInt, IsNotEmpty, IsString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { PostDto } from './posts.dto';

export class ResponsePostDto extends PostDto{
  @IsInt()
  @IsNotEmpty()
  @ApiProperty({
    required: true,
    minimum: 1,
    maximum: 100,
    example: 25,
    description: 'User Id for Post.'
  })
  'userId': number;

  @IsInt()
  @IsNotEmpty()
  @ApiProperty({
    required: true,
    minimum: 1,
    maximum: 100,
    example: 11,
    description: 'Post Id.'})
  'id': number;

  @IsString()
  @IsNotEmpty()
  @ApiProperty({
    required: true,
    example: "Post Title",
    description: 'Title of Post.'})
  'title': string;

  @IsString()
  @IsNotEmpty()
  @ApiProperty({
    required: true,
    example: "This is a body of post.",
    description : "Write the body of the post."
  })
  'body': string;
}