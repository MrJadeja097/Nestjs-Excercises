import { Injectable } from '@nestjs/common';
import { User } from 'src/interfaces';

@Injectable()
export class UserService {
  async allUsers(): Promise<User[] | Error> {
    try {
      const allUsers = await fetch('https://jsonplaceholder.typicode.com/users', {
        method: 'Get',
      });
      const data = await allUsers.json();
      if (Object.keys(data).length == 0) {
        throw new Error('NOT FOUND ANY USER.');
      }
      return data;
    } catch (error) {
      console.log(error);
      return error ? error : new Error('Can not get all Users.');
    }
  }

  async userById(id: number): Promise<User | Error> {
    try {
      const singleUser = await fetch(
        `https://jsonplaceholder.typicode.com/users/${id}`,
        { method: 'Get' },
      );
     const data = await singleUser.json();
      if (Object.keys(data).length == 0) {
        throw new Error('NOT FOUND ANY USER.');
      }
      return data;
    } catch (error) {
      return error ? error : new Error('Can not get specific Users.');
    }
  }
}
