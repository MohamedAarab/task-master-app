import { Pipe, PipeTransform } from '@angular/core';
import { TaskFilterModel, TaskModel } from '@task-master-app/features/task';

@Pipe({
  name: 'highlightTask',
  standalone: true,
})
export class HighlightTaskPipe implements PipeTransform {
  transform(task: TaskModel, filter: TaskFilterModel | null | undefined): boolean {
    if (!filter) {
      return false;
    }

    const hasActiveFilter =
      !!filter.query ||
      filter.status !== 'all' ||
      filter.priority !== 'all' ||
      !!filter.dueBefore;

    if (!hasActiveFilter) {
      return false;
    }

    return this._matchesFilter(task, filter);
  }

  private _matchesFilter(task: TaskModel, filter: TaskFilterModel): boolean {
    const queryMatch = filter.query
      ? (task.title + task.description).toLowerCase().includes(filter.query.toLowerCase())
      : true;

    const statusMatch =
      filter.status === 'all' ||
      (filter.status === 'completed' ? task.completed : !task.completed);

    const priorityMatch = filter.priority === 'all' || task.priority === filter.priority;

    const deadlineMatch = filter.dueBefore
      ? new Date(task.dueDate).getTime() <= new Date(filter.dueBefore).getTime()
      : true;

    return queryMatch && statusMatch && priorityMatch && deadlineMatch;
  }
}
