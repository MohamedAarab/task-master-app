import { TaskPriority } from './task.model';

export type TaskStatusFilter = 'all' | 'open' | 'completed';

export interface TaskFilterModel {
  query: string;
  status: TaskStatusFilter;
  priority: TaskPriority | 'all';
  dueBefore: string; // ISO date (YYYY-MM-DD)
}
