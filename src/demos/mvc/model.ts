export interface Task {
  id: number;
  text: string;
  done: boolean;
}

export class TaskModel {
  private tasks: Task[] = [];
  private nextId = 1;
  private listeners = new Set<() => void>();

  addTask(text: string): Task {
    const task = { id: this.nextId++, text, done: false };
    this.tasks.push(task);
    this.notify();
    return task;
  }

  toggleTask(id: number): void {
    const task = this.tasks.find((t) => t.id === id);
    if (task) {
      task.done = !task.done;
      this.notify();
    }
  }

  deleteTask(id: number): void {
    this.tasks = this.tasks.filter((t) => t.id !== id);
    this.notify();
  }

  getTasks(): Task[] {
    return [...this.tasks];
  }

  subscribe(listener: () => void): () => void {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }

  private notify() {
    this.listeners.forEach((l) => l());
  }
}
