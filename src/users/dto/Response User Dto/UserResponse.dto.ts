import { AutoMap } from '@automapper/classes';
import { Posts } from 'src/posts/entities/posts.entity';

export class UserResponseDto {
  @AutoMap()
  public id: number;

  @AutoMap()
  public name: string;

  @AutoMap()
  public city: string;

  @AutoMap()
  public mobileNo: string;

  @AutoMap()
  public email: string;

  @AutoMap()
  public createdAt: Date;

  @AutoMap()
  public updatedAt: Date;

  @AutoMap()
  public posts: Posts[];
}
