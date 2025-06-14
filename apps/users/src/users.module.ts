import { Module } from '@nestjs/common';
import { UserController } from './users.controller';
import { ConfigModule } from '@nestjs/config';
import { GetAllUserService } from './services/get-all-user.service';
import { GetUserByIdService } from './services/get-user-by-id.service';
import { CreateUserService } from './services/create-user.service';
import { GetPaginatedUserDataService } from './services/get-paginated-user-data.service';
import { AutoMapperProfile } from './profiles/user.profile';
import { classes } from '@automapper/classes';
import { AutomapperModule } from '@automapper/nestjs';
import * as Joi from 'joi';
import { RabbitMQModule } from '@app/common';
import { GetUserAndServiceDataService } from './services/get-user-and-posts-data.service';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      validationSchema: Joi.object({
        PORT: Joi.number().required()
      }),
      envFilePath: './apps/users/.env',
    }),
    AutomapperModule.forRoot({
      strategyInitializer: classes(),
    }),
    RabbitMQModule.register({
      name: 'POSTS'
    })
    
  ],
  controllers: [UserController],
  providers: [
    AutoMapperProfile,
    GetAllUserService,
    GetUserByIdService,
    CreateUserService,
    GetPaginatedUserDataService,
    GetUserAndServiceDataService
  ],
})
export class UsersModule {}
