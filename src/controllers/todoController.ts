import { CreateTodoRequest, RequestDto } from "../dtos/request/request";
import { ResponseDto } from "../dtos/response/response";
import { MiddlewareFactory } from "../factories/middlewareFactories/middlewareFactories";
import { TodoService } from "../services/implementations/todoService";

export class TodoController {
  private readonly todoService;
  constructor(todoService: TodoService) {
    this.todoService = todoService;
  }
  createTodoHandler(req: RequestDto, res: ResponseDto) {
    // Set the handlers
    MiddlewareFactory.createAuthMiddleware().handle(req, res);

    const createTodo = new CreateTodoRequest(
      req.body.itemName,
      req.body.description
    );
    this.todoService.createTodo(createTodo);
  }
}
