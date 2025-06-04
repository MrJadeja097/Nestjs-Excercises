import { Injectable } from '@nestjs/common';

@Injectable()
export class TodosService {

    async allTodos() {
        try {
            const allTodos = await fetch("https://jsonplaceholder.typicode.com/todos", {method : "Get"})
            return allTodos.json();
        } catch (error) {
            return error;
        }
    }

    async todoById(id : number){
                try {
            const singleTodo = await fetch(`https://jsonplaceholder.typicode.com/todos/${id}`, {method : "Get"})
            return singleTodo.json();
        } catch (error) {
            return error;
        }
    }
}
