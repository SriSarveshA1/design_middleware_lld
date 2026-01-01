export class ResponseDto {
  statusCode: number;
  headers: Record<string, any>;
  body: Record<string, any>;

  // Todo: we can use builder pattern if the time permits
  constructor(
    statusCode: number,
    headers: Record<string, any>,
    body: Record<string, any>
  ) {
    this.statusCode = statusCode;
    this.headers = headers;
    this.body = body;
  }
}

export class CreateTodoResponse {
  todoId: string;
  constructor(todoId: string) {
    this.todoId = todoId;
  }
}
