import { TodoEntity } from "../../domain/entities/todo";
import { CreateTodoRequest } from "../../dtos/request/request";
import { CreateTodoResponse } from "../../dtos/response/response";
import { ITodoService } from "../interfaces/interfaces";

export class TodoService implements ITodoService {
  createTodo(createTodoRequest: CreateTodoRequest): CreateTodoResponse {
    // Will use the todo request to create t
    const todo = new TodoEntity(
      "RandomId",
      createTodoRequest.itemName,
      createTodoRequest.description
    );
    return {
      todoId: todo.todoId,
    };
  }
}
