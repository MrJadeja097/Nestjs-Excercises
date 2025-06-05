import { Controller, Get, Param, ParseIntPipe } from '@nestjs/common';
import { TodosService } from './todos.service';
import { Todo } from 'src/interfaces';

@Controller('todos')
export class TodosController {
  constructor(private todos: TodosService) {}

  @Get('all')
  getAllTodos(): Promise<Error | Todo[]> {
    return this.todos.allTodos();
  }

  @Get(':id')
  getTodoById(@Param('id', ParseIntPipe) id: number): Promise<Error | Todo> {
    return this.todos.todoById(id);
  }
}
