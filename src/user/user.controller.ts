import { Controller, Get, Param } from '@nestjs/common';
import { UserService } from './user.service';

@Controller('users')
export class UserController {

    constructor(private users:UserService){}

    @Get("all")
    getAllUsers(){
        return this.users.allUsers();
    }

    @Get(":id")
    getUserById(@Param('id') id:number){
        return this.users.userById(id);
    }
}
