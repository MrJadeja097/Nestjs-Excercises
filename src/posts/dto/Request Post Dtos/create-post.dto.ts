import { AutoMap } from '@automapper/classes';
import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsNotEmpty } from 'class-validator';
import { User } from 'src/users/entities/user.entity';

export class PostCreateDto {
  
  @ApiProperty()
  @AutoMap()
  public userId: User;
  // public userId: number;

  @AutoMap()
  @ApiProperty({ description: 'Title of Post', example: 'Post Title' })
  @IsString()
  @IsNotEmpty()
  public title: string;

  @AutoMap()
  @ApiProperty({ description: 'Post Body', example: 'This is a body of post.' })
  @IsString()
  @IsNotEmpty()
  public body: string;
}
