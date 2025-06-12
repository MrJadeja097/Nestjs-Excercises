import { Module } from '@nestjs/common';
import { UsersController } from './users.controller';
import { User } from './entities/user.entity';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CreateUserService } from './services/create-user.service';
import { GetAllUsersService } from './services/get-all-users.service';
import { GetUserByIdService } from './services/get-user-by-id.service';
import { RemoveUserService } from './services/remove-user.service';
import { UpdateUserService } from './services/update-post.service';
import { AutoMapperProfile } from 'src/utils/autoMappingHelper.util';


@Module({
  imports: [TypeOrmModule.forFeature([User])],
  controllers: [UsersController],
  providers: [ CreateUserService, GetAllUsersService,GetUserByIdService, UpdateUserService,RemoveUserService,AutoMapperProfile],
  exports: [GetUserByIdService]
})
export class UsersModule {}
