import {ITaskModel} from "../model/TaskModel";

export interface ITaskController {
  addTask(title: string): void;

  toggleTaskStatus(id: number): void;

  deleteTask(id: number): void;

  getTasks(): any[];
}

export class TaskController implements ITaskController {
  private model: ITaskModel;

  constructor(model: ITaskModel) {
    this.model = model;
  }

  addTask(title: string) {
    this.model.addTask(title);
  }

  toggleTaskStatus(id: number) {
    this.model.toggleTaskStatus(id);
  }

  deleteTask(id: number) {
    this.model.deleteTask(id);
  }

  getTasks(): any[] {
    return this.model.getTasks();
  }
}
