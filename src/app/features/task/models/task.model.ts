export type TaskPriority = 'low' | 'medium' | 'high';

export interface TaskModel {
  id: string;
  title: string;
  description: string;
  priority: TaskPriority;
  dueDate: string;
  createdAt: string;
  completed: boolean;
}
