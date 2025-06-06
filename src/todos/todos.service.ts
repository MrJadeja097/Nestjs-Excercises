import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { TodoDto } from './dto/todos.dto';

@Injectable()
export class TodosService {
  async allTodos(): Promise<TodoDto[] | HttpException> {
    try {
      const allTodos = await fetch(
        'https://jsonplaceholder.typicode.com/todos',
        { method: 'Get' },
      );
      const data = await allTodos.json();
      if (Object.keys(data).length == 0) {
      return new HttpException('NOT FOUND ANY DATA.',HttpStatus.NOT_FOUND);
      }
      return data;
    } catch (error) {
      return new HttpException('NOT FOUND ANY DATA.',HttpStatus.NOT_FOUND);
    }
  }

  async todoById(id: number): Promise<TodoDto | HttpException> {
    try {
      const singleTodo = await fetch(
        `https://jsonplaceholder.typicode.com/todos/${id}`,
        { method: 'Get' },
      );
      const data = await singleTodo.json();
      if (Object.keys(data).length == 0) {
      return new HttpException('NOT FOUND ANY DATA.',HttpStatus.NOT_FOUND);
      }
      return data;
    } catch (error) {
      return new HttpException('NOT FOUND ANY DATA.',HttpStatus.NOT_FOUND);
    }
  }

  async createTodo(
    todoDto: TodoDto,
  ): Promise<{ id: number; message: string } | HttpException> {
    try {
      const addTodos = await fetch(
        'https://jsonplaceholder.typicode.com/todos',
        { method: 'Post', body: JSON.stringify(todoDto) },
      );
      const data: { id: number; message: string } = await addTodos.json();

      if (Object.keys(data).length == 0) {
        return new HttpException(
          'Error while creating todo.',
          HttpStatus.NOT_FOUND,
        );
      }

      data['message'] = 'Todo Created Successfully.';

      return data;
    } catch (error) {
      return new HttpException('Error while creating todo.',HttpStatus.NOT_FOUND);
    }
  }
}
