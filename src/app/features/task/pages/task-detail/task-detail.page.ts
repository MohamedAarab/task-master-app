import { Component, inject, OnDestroy, ChangeDetectionStrategy } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { AsyncPipe, NgIf } from '@angular/common';
import { Observable, Subscription, switchMap, tap, of, shareReplay, map, concat } from 'rxjs';
import { TaskDetailComponent } from '../../components/task-detail/task-detail.component';
import { TaskService } from '../../services';
import { TaskModel } from "../../models";
import { NotificationService } from "@task-master-app/features/notification";

@Component({
  selector: 'tma-task-item-page',
  standalone: true,
  imports: [
    TaskDetailComponent,
    AsyncPipe,
    NgIf,
    RouterLink,
  ],
  templateUrl: './task-detail.page.html',
  styleUrl: './task-detail.page.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class TaskDetailPage implements OnDestroy {
  private readonly _taskService: TaskService = inject(TaskService);
  private readonly _route: ActivatedRoute = inject(ActivatedRoute);
  private readonly _router: Router = inject(Router);
  private readonly _notificationService = inject(NotificationService);
  private readonly _subscriptions: Subscription = new Subscription();

  private readonly _taskStream$ = this._route.paramMap.pipe(
    // Reageer op route-id, laad taak (of maak er een) en deel de stream met meerdere subscribers.
    switchMap(params => this._resolveTaskStream(params.get('id'))),
    tap(task => task && this._taskService.selectTask(task.id)),
    shareReplay(1)
  );

  readonly task$ = this._taskStream$;
  // Loading is true tot de eerste task-emissie binnenkomt.
  readonly loading$ = concat(
    of(true),
    this._taskStream$.pipe(map(() => false))
  );

  onToggle(taskId: string): void {
    // Bij toggles de async call opslaan in subscriptions voor cleanup.
    this._subscriptions.add(
      this._taskService.toggleCompleted(taskId).subscribe(() => {
        this._notificationService.show('Taakstatus bijgewerkt', 'info');
      })
    );
  }

  onSave(task: TaskModel): void {
    // Bewaart wijzigingen via fake API en ruimt subscriptions op bij destroy.
    this._subscriptions.add(
      this._taskService.updateTask(task.id, task).subscribe(() => {
        this._notificationService.show('Taak opgeslagen', 'success');
      })
    )
  }

  onDelete(taskId: string): void {
    // Verwijdert taak en navigeert terug naar de lijst.
    this._subscriptions.add(
      this._taskService.deleteTask(taskId).subscribe(() => {
        this._taskService.selectTask(null);
        this._router.navigate(['/taken']);
        this._notificationService.show('Taak verwijderd', 'danger');
      })
    );
  }

  private _resolveTaskStream(id: string | null): Observable<TaskModel | null> {
    if (!id) {
      const first = this._taskService.getFirstTask();
      if (first) {
        this._taskService.selectTask(first.id);
        this._router.navigate(['taken', first.id], { replaceUrl: true });
        return this._taskService.taskById$(first.id);
      }
      return of(null);
    }

    if (id === 'new') {
      return this._taskService.upsertTask({
        title: 'Nieuwe taak',
        description: '',
        priority: 'medium',
        dueDate: new Date().toISOString(),
        createdAt: new Date().toISOString(),
        completed: false,
      }).pipe(
        tap(fresh => {
          this._taskService.selectTask(fresh.id);
          this._router.navigate(['taken', fresh.id], { replaceUrl: true });
        }),
        switchMap(fresh => this._taskService.taskById$(fresh.id))
      );
    }

    this._taskService.selectTask(id);
    return this._taskService.taskById$(id);
  }

  ngOnDestroy(): void {
    this._subscriptions.unsubscribe();
  }
}
