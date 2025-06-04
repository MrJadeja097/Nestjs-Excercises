import { Injectable } from '@nestjs/common';
import { User } from 'src/interfaces';

@Injectable()
export class UserService {

    async allUsers(): Promise<User[] | Error> {
        try {
            const allUsers = await fetch("https://jsonplaceholder.typicode.com/users", {method : "Get"})
            return allUsers.json();
        } catch (error) {
            return error;
        }
    }

    async userById(id : number): Promise<User | Error>{
        try {
            const singleUser = await fetch(`https://jsonplaceholder.typicode.com/users/${id}`, {method : "Get"})
            return singleUser.json();
        } catch (error) {
            return error;
        }
    }
}
