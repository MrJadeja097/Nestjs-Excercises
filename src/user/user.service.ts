import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { UserDto } from './dto/user.dto';

@Injectable()
export class UserService {
  async allUsers(): Promise<UserDto[] | HttpException> {
    try {
      const allUsers = await fetch(
        'https://jsonplaceholder.typicode.com/users',
        {
          method: 'Get',
        },
      );
      const data = await allUsers.json();
      if (Object.keys(data).length == 0) {
        return new HttpException('Not found any user.', HttpStatus.NOT_FOUND);
      }
      return data;
    } catch (error) {
      console.log(error);
      return new HttpException('Not found any user.', HttpStatus.NOT_FOUND);
    }
  }

  async userById(id: number): Promise<UserDto | HttpException> {
    try {
      const singleUser = await fetch(
        `https://jsonplaceholder.typicode.com/users/${id}`,
        { method: 'Get' },
      );
      const data = await singleUser.json();
      if (Object.keys(data).length == 0) {
        return new HttpException('Not found any user.', HttpStatus.NOT_FOUND);
      }
      return data;
    } catch (error) {
      return new HttpException('Not found any user.', HttpStatus.NOT_FOUND);
    }
  }

  async createUser(
    userDto: UserDto,
  ): Promise<{ id: number; message: string } | HttpException> {
    try {
      const addTodos = await fetch(
        'https://jsonplaceholder.typicode.com/users',
        { method: 'Post', body: JSON.stringify(userDto) },
      );
      const data: { id: number; message: string } = await addTodos.json();

      if (Object.keys(data).length == 0) {
        return new HttpException(
          'Error while creating user.',
          HttpStatus.NOT_FOUND,
        );
      }

      data['message'] = 'User Created Successfully.';

      return data;
    } catch (error) {
      return new HttpException(
        'Error while creating user.',
        HttpStatus.NOT_FOUND,
      );
    }
  }
}
