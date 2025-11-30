import { Component, inject, OnDestroy, ChangeDetectionStrategy } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { AsyncPipe, NgIf } from '@angular/common';
import { BehaviorSubject, combineLatest, map, startWith, Subscription } from 'rxjs';
import { TaskListComponent, TaskSearchComponent } from '../../components';
import { TaskService } from '../../services';
import { TaskFilterModel } from '../../models';
import { NotificationService } from "@task-master-app/features/notification";

@Component({
  selector: 'tma-task-list-page',
  standalone: true,
  imports: [
    TaskListComponent,
    TaskSearchComponent,
    RouterLink,
    AsyncPipe,
    NgIf
  ],
  templateUrl: './task-list.page.html',
  styleUrl: './task-list.page.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class TaskListPage implements OnDestroy {
  private readonly _taskService: TaskService = inject(TaskService);
  private readonly _router: Router = inject(Router);
  private readonly _notificationService = inject(NotificationService);
  private readonly _subscriptions: Subscription = new Subscription();

  // Houdt de actieve filters bij via een BehaviorSubject zodat we altijd een actuele waarde hebben.
  private readonly _filter$ = new BehaviorSubject<TaskFilterModel>({
    query: '',
    status: 'all',
    priority: 'all',
    dueBefore: '',
  });

  readonly filters$ = this._filter$.asObservable();

  // Combineer taken + filters; startWith(null) triggert skeleton tot data arriveert.
  readonly tasks$ = combineLatest([this._taskService.tasks$, this._filter$]).pipe(
    map(([tasks, filter]) =>
      tasks.filter(task => {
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
      })
    ),
    startWith(null)
  );

  // Toggle completion via service (async fake API), unsubscribe bij destroy.
  onToggle(taskId: string): void {
    this._subscriptions.add(
      this._taskService.toggleCompleted(taskId).subscribe(() => {
        this._notificationService.show('Taakstatus bijgewerkt', 'info');
      })
    );
  }

  // Navigatie naar detail; guard vraagt login indien nodig.
  onView(taskId: string): void {
    this._taskService.selectTask(taskId);
    this._router.navigate(['/taken', taskId]);
  }

  // Ontvang nieuwe filters uit zoekcomponent.
  onFilterChange(filter: TaskFilterModel): void {
    this._filter$.next(filter);
  }

  ngOnDestroy() {
    this._subscriptions.unsubscribe();
  }
}
