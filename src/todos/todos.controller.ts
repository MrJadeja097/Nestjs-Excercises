import { Controller, Get, Param } from '@nestjs/common';
import { TodosService } from './todos.service';

@Controller('todos')
export class TodosController {
    constructor(private todos:TodosService){}

    @Get("all")
    getAllTodos(){
        return this.todos.allTodos();
    }

    @Get(":id")
    getTodoById(@Param('id') id:number){
        return this.todos.todoById(id);
    }
}
