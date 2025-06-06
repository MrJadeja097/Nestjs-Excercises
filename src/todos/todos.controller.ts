import { Body, Controller, Get, HttpException, Param, ParseIntPipe, Post, UsePipes, ValidationPipe } from '@nestjs/common';
import { TodosService } from './todos.service';
import { TodoDto } from './dto/todos.dto';

@Controller('todos')
export class TodosController {
  constructor(private todos: TodosService) {}

  @Get('all')
  getAllTodos(): Promise<TodoDto[] | HttpException> {
    return this.todos.allTodos();
  }

  @Get(':id')
  getTodoById(@Param('id', ParseIntPipe) id: number): Promise<TodoDto | HttpException> {
    return this.todos.todoById(id);
  }

  @Post('add')
  createTodo(@Body() todoDto : TodoDto) : Promise<{ id: number; message: string } | HttpException>{
    return this.todos.createTodo(todoDto);
  }
}
