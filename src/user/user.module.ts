import { Module } from '@nestjs/common';
import { UserController } from './user.controller';
import { GetAllUserService } from './services/get-all-user.service';
import { GetUserByIdService } from './services/get-user-by-id.service';
import { CreateUserService } from './services/create-user.service';
import { GetPaginatedUserDataService } from './services/get-paginated-user-data.service';
import { AutoMapperProfile } from './services/mapping-helper.service';

@Module({
  controllers: [UserController],
  providers: [ GetAllUserService, GetUserByIdService, CreateUserService, GetPaginatedUserDataService, AutoMapperProfile],
  exports : [GetUserByIdService]
})
export class UserModule {}
