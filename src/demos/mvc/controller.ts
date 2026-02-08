import { TaskModel } from "./model";

export class TaskController {
  private model: TaskModel;

  constructor(model: TaskModel) {
    this.model = model;
  }

  handleAddTask(text: string): string | null {
    const trimmed = text.trim();
    if (!trimmed) return "Task text cannot be empty";
    this.model.addTask(trimmed);
    return null;
  }

  handleToggleTask(id: number): void {
    this.model.toggleTask(id);
  }

  handleDeleteTask(id: number): void {
    this.model.deleteTask(id);
  }

  getTasks() {
    return this.model.getTasks();
  }
}
