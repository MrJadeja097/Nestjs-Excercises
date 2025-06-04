import { Controller, Get, Param } from '@nestjs/common';
import { UserService } from './user.service';
import { User } from 'src/interfaces';

@Controller('users')
export class UserController {

    constructor(private users:UserService){}

    @Get("all")
    getAllUsers() : Promise<User[] | Error>{
        return this.users.allUsers();
    }

    @Get(":id")
    getUserById(@Param('id') id:number) : Promise<User | Error>{
        return this.users.userById(id);
    }
}
