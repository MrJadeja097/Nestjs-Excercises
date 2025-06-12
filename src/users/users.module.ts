import { Module } from '@nestjs/common';
import { UsersController } from './users.controller';
import { User } from './entities/user.entity';
import { Posts } from './entities/posts.entity';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CreateUserService } from 'src/services/create-user.service';
import { AutoMapperProfile } from './profile/user.profile';
import { GetAllUsersService } from 'src/services/get-all-users.service';
import { GetUserByIdService } from 'src/services/get-user-by-id.service';
import { UpdateUserService } from 'src/services/update-user.service';
import { RemoveUserService } from 'src/services/remove-user.service';

@Module({
  imports: [TypeOrmModule.forFeature([User])],
  controllers: [UsersController],
  providers: [ CreateUserService, GetAllUsersService,GetUserByIdService, UpdateUserService,RemoveUserService,AutoMapperProfile],
})
export class UsersModule {}
