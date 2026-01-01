// we will have basic todo entity
export class TodoEntity {
  todoId: string;
  itemName: string;
  description: string;

  constructor(todoId: string, itemName: string, description: string) {
    this.todoId = todoId;
    this.itemName = itemName;
    this.description = description;
  }
}
