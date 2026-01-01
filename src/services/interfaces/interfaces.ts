import { CreateTodoRequest } from "../../dtos/request/request";
import { CreateTodoResponse } from "../../dtos/response/response";

export interface IAuthService {
  validateToken(token: string): boolean;
}

export interface ITodoService {
  createTodo(createTodoRequest: CreateTodoRequest): CreateTodoResponse;
}
