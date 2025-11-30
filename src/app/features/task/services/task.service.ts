import { Injectable, inject } from '@angular/core';
import { BehaviorSubject, Observable, combineLatest, map, switchMap } from 'rxjs';
import { TaskModel } from '../models';
import { FakeApiService } from './fake-api.service';

@Injectable({
  providedIn: 'root',
})
export class TaskService {
  private readonly _api = inject(FakeApiService);

  private readonly _selectedTaskIdSubject = new BehaviorSubject<string | null>(null);
  readonly selectedTaskId$ = this._selectedTaskIdSubject.asObservable();

  readonly tasks$ = this._api.getTasks();

  readonly selectedTask$: Observable<TaskModel | null> = combineLatest([
    this.tasks$,
    this.selectedTaskId$,
  ]).pipe(map(([tasks, id]) => tasks.find(task => task.id === id) ?? null));

  selectTask(taskId: string | null): void {
    this._selectedTaskIdSubject.next(taskId);
  }

  toggleCompleted(taskId: string): Observable<TaskModel | null> {
    return this._api.toggleCompleted(taskId);
  }

  updateTask(taskId: string, update: Partial<TaskModel>): Observable<TaskModel | null> {
    return this._api.updateTask(taskId, update);
  }

  upsertTask(task: Partial<TaskModel>): Observable<TaskModel> {
    if (task.id) {
      return this._api.updateTask(task.id, task).pipe(
        switchMap(() => this._api.getTask(task.id!)),
        map(updated => (updated ?? (task as TaskModel)))
      );
    }
    return this._api.createTask(task);
  }

  deleteTask(taskId: string): Observable<void> {
    return this._api.deleteTask(taskId);
  }

  taskById$(taskId: string): Observable<TaskModel | null> {
    return this._api.getTask(taskId);
  }

  getFirstTask(): TaskModel | null {
    return this._api.snapshot()[0] ?? null;
  }
}
