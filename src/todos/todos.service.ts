import { Injectable } from '@nestjs/common';
import { Todo } from 'src/interfaces';

@Injectable()
export class TodosService {

    async allTodos() : Promise<Todo[] | Error>{
        try {
            const allTodos  = await fetch("https://jsonplaceholder.typicode.com/todos", {method : "Get"})
            return allTodos.json();
        } catch (error) {
            return error;
        }
    }

    async todoById(id : number) : Promise<Todo | Error>{
                try {
            const singleTodo = await fetch(`https://jsonplaceholder.typicode.com/todos/${id}`, {method : "Get"})
            return singleTodo.json();
        } catch (error) {
            return error 
        }
    }
}
