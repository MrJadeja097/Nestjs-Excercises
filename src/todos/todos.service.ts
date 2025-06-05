import { Injectable } from '@nestjs/common';
import { Todo } from 'src/interfaces';

@Injectable()
export class TodosService {
  async allTodos(): Promise<Todo[] | Error> {
    try {
      const allTodos = await fetch(
        'https://jsonplaceholder.typicode.com/todos',
        { method: 'Get' },
      );
      const data = await allTodos.json();
      if (Object.keys(data).length == 0) {
        throw new Error('NOT FOUND ANY DATA.');
      }
      return data;
    } catch (error) {
      return error ? error : new Error("Can not get any data.")
    }
  }

  async todoById(id: number): Promise<Todo | Error> {
    try {
      const singleTodo = await fetch(
        `https://jsonplaceholder.typicode.com/todos/${id}`,
        { method: 'Get' },
      );
      const data = await singleTodo.json();
      if (Object.keys(data).length == 0) {
        throw new Error('NOT FOUND ANY DATA.');
      }
      return data;
    } catch (error) {
      return error ? error : new Error("Can not get any data.")
    }
  }
}
