import { Injectable } from '@angular/core';
import { BehaviorSubject, combineLatest, map, Observable } from 'rxjs';
import { TaskModel } from '../models';

@Injectable({
  providedIn: 'root',
})
export class TaskService {
  private readonly tasksSubject = new BehaviorSubject<TaskModel[]>(this._seedTasks());
  readonly tasks$ = this.tasksSubject.asObservable();

  private readonly selectedTaskIdSubject = new BehaviorSubject<string | null>(null);
  readonly selectedTaskId$ = this.selectedTaskIdSubject.asObservable();

  readonly selectedTask$: Observable<TaskModel | null> = combineLatest([
    this.tasks$,
    this.selectedTaskId$,
  ]).pipe(
    map(([tasks, id]) => tasks.find(task => task.id === id) ?? null)
  );

  selectTask(taskId: string | null): void {
    this.selectedTaskIdSubject.next(taskId);
  }

  toggleCompleted(taskId: string): void {
    this.tasksSubject.next(
      this.tasksSubject.getValue().map(task =>
        task.id === taskId ? { ...task, completed: !task.completed } : task
      )
    );
  }

  updateTask(taskId: string, update: Partial<TaskModel>): void {
    this.tasksSubject.next(
      this.tasksSubject.getValue().map(task =>
        task.id === taskId ? { ...task, ...update } : task
      )
    );
  }

  upsertTask(task: Partial<TaskModel>): TaskModel {
    const tasks = this.tasksSubject.getValue();
    const existing = task.id ? tasks.find(t => t.id === task.id) : undefined;

    if (existing) {
      const updated: TaskModel = { ...existing, ...task } as TaskModel;
      this.updateTask(existing.id, updated);
      return updated;
    }

    const fresh: TaskModel = {
      id: this._createId(),
      title: task.title ?? 'Nieuwe taak',
      description: task.description ?? '',
      priority: task.priority ?? 'medium',
      dueDate: task.dueDate ?? new Date().toISOString(),
      createdAt: task.createdAt ?? new Date().toISOString(),
      completed: task.completed ?? false,
    };

    this.tasksSubject.next([...tasks, fresh]);
    return fresh;
  }

  taskById$(taskId: string): Observable<TaskModel | null> {
    return this.tasks$.pipe(map(tasks => tasks.find(task => task.id === taskId) ?? null));
  }

  getFirstTask(): TaskModel | null {
    return this.tasksSubject.getValue()[0] ?? null;
  }

  private _createId(): string {
    if (typeof crypto !== 'undefined' && 'randomUUID' in crypto) {
      return crypto.randomUUID();
    }
    return Math.random().toString(36).slice(2, 10);
  }

  private _seedTasks(): TaskModel[] {
    const now = new Date();
    const formatDate = (deltaDays: number) => {
      const date = new Date(now);
      date.setDate(date.getDate() + deltaDays);
      return date.toISOString();
    };

    return [
      {
        id: this._createId(),
        title: 'Landingpage bijwerken',
        description: 'Hero kop herschrijven en call-to-actions aanscherpen.',
        priority: 'high',
        dueDate: formatDate(2),
        createdAt: formatDate(-4),
        completed: false,
      },
      {
        id: this._createId(),
        title: 'Database opschonen',
        description: 'Verouderde records verwijderen en checken of de indexes nog kloppen.',
        priority: 'medium',
        dueDate: formatDate(5),
        createdAt: formatDate(-10),
        completed: true,
      },
      {
        id: this._createId(),
        title: 'Sprint demo voorbereiden',
        description: 'Slides nalopen en laatste bugfixes testen.',
        priority: 'low',
        dueDate: formatDate(1),
        createdAt: formatDate(-2),
        completed: false,
      },
    ];
  }
}
