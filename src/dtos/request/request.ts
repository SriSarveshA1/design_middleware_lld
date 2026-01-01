export class RequestDto {
  path: string;
  method: string;
  headers: Record<string, string>;
  body: Record<string, any>;

  // Todo: we can use builder pattern if the time permits
  constructor(
    path: string,
    method: string,
    headers: Record<string, string>,
    body: Record<string, any>
  ) {
    this.path = path;
    this.method = method;
    this.headers = headers;
    this.body = body;
  }
}

export class CreateTodoRequest {
  itemName: string;
  description: string;

  constructor(itemName: string, description: string) {
    this.itemName = itemName;
    this.description = description;
  }
}
