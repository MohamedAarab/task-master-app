import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, of } from 'rxjs';
import { delay, map } from 'rxjs/operators';
import { TaskModel } from '../models';

@Injectable({
  providedIn: 'root',
})
export class FakeApiService {
  // Gedraagt zich als een mini-backend met in-memory data + latency simulatie.
  private readonly _tasksSubject = new BehaviorSubject<TaskModel[]>(this._seedTasks());
  private readonly _latencyMs = 120;

  getTasks(): Observable<TaskModel[]> {
    return this._simulateLatency(this._tasksSubject.asObservable());
  }

  getTask(taskId: string): Observable<TaskModel | null> {
    return this.getTasks().pipe(map(tasks => tasks.find(task => task.id === taskId) ?? null));
  }

  createTask(payload: Partial<TaskModel>): Observable<TaskModel> {
    const tasks = this._tasksSubject.getValue();
    const newTask: TaskModel = {
      id: this._createId(),
      title: payload.title ?? 'Nieuwe taak',
      description: payload.description ?? '',
      priority: payload.priority ?? 'medium',
      dueDate: payload.dueDate ?? new Date().toISOString(),
      createdAt: payload.createdAt ?? new Date().toISOString(),
      completed: payload.completed ?? false,
    };

    this._tasksSubject.next([...tasks, newTask]);
    return this._simulateLatency(of(newTask));
  }

  updateTask(taskId: string, update: Partial<TaskModel>): Observable<TaskModel | null> {
    const updatedList = this._tasksSubject.getValue().map(task =>
      task.id === taskId ? { ...task, ...update } : task
    );
    const updatedTask = updatedList.find(task => task.id === taskId) ?? null;
    this._tasksSubject.next(updatedList);
    return this._simulateLatency(of(updatedTask));
  }

  deleteTask(taskId: string): Observable<void> {
    this._tasksSubject.next(this._tasksSubject.getValue().filter(task => task.id !== taskId));
    return this._simulateLatency(of(void 0));
  }

  toggleCompleted(taskId: string): Observable<TaskModel | null> {
    const updatedList = this._tasksSubject.getValue().map(task =>
      task.id === taskId ? { ...task, completed: !task.completed } : task
    );
    const updatedTask = updatedList.find(task => task.id === taskId) ?? null;
    this._tasksSubject.next(updatedList);
    return this._simulateLatency(of(updatedTask));
  }

  snapshot(): TaskModel[] {
    return this._tasksSubject.getValue();
  }

  private _simulateLatency<T>(value: Observable<T>): Observable<T> {
    return value.pipe(delay(this._latencyMs));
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
        id: '1',
        title: 'Landingpage bijwerken',
        description: 'Hero kop herschrijven en call-to-actions aanscherpen.',
        priority: 'high',
        dueDate: formatDate(2),
        createdAt: formatDate(-4),
        completed: false,
      },
      {
        id: '2',
        title: 'Database opschonen',
        description: 'Verouderde records verwijderen en checken of de indexes nog kloppen.',
        priority: 'medium',
        dueDate: formatDate(5),
        createdAt: formatDate(-10),
        completed: true,
      },
      {
        id: '3',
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
