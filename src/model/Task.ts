export interface ITask {
  id: number;
  title: string;
  completed: boolean;
}

export class Task implements ITask {
  constructor(
    public id: number,
    public title: string,
    public completed: boolean = false
  ) {
  }
}