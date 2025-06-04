import { Injectable } from '@nestjs/common';

@Injectable()
export class UserService {

    async allUsers() {
        try {
            const allUsers = await fetch("https://jsonplaceholder.typicode.com/users", {method : "Get"})
            return allUsers.json();
        } catch (error) {
            return error;
        }
    }

    async userById(id : number){
        try {
            const singleUser = await fetch(`https://jsonplaceholder.typicode.com/users/${id}`, {method : "Get"})
            return singleUser.json();
        } catch (error) {
            return error;
        }
    }
}
