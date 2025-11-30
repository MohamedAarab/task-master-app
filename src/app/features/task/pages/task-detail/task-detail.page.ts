import { Component, inject, OnDestroy } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { AsyncPipe, NgIf } from '@angular/common';
import { map, Subscription, switchMap, tap } from 'rxjs';
import { TaskDetailComponent } from '../../components/task-detail/task-detail.component';
import { TaskService } from '../../services';
import { TaskModel } from "../../models";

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
  styleUrl: './task-detail.page.scss'
})
export class TaskDetailPage implements OnDestroy {
  private readonly _taskService: TaskService = inject(TaskService);
  private readonly _route: ActivatedRoute = inject(ActivatedRoute);
  private readonly _router: Router = inject(Router);
  private readonly _subscriptions: Subscription = new Subscription();

  readonly task$ = this._route.paramMap.pipe(
    map(params => params.get('id')),
    tap(id => this._ensureSelection(id)),
    switchMap(id => (id ? this._taskService.taskById$(id) : this._taskService.selectedTask$)),
    tap(task => task && this._taskService.selectTask(task.id)),
  );

  onToggle(taskId: string): void {
    this._subscriptions.add(
      this._taskService.toggleCompleted(taskId).subscribe()
    );
  }

  onSave(task: TaskModel): void {
    this._subscriptions.add(
      this._taskService.updateTask(task.id, task).subscribe()
    )
  }

  private _ensureSelection(id: string | null): void {
    if (!id) {
      const first = this._taskService.getFirstTask();
      if (first) {
        this._taskService.selectTask(first.id);
        this._router.navigate(['taken', first.id], { replaceUrl: true });
      }
      return;
    }

    if (id === 'new') {
      const upsertTaskSub = this._taskService.upsertTask({
        title: 'Nieuwe taak',
        description: '',
        priority: 'medium',
        dueDate: new Date().toISOString(),
        createdAt: new Date().toISOString(),
        completed: false,
      }).subscribe(fresh => {
        this._taskService.selectTask(fresh.id);
        this._router.navigate(['taken', fresh.id], { replaceUrl: true });
      });
      this._subscriptions.add(upsertTaskSub);
      return;
    }

    this._taskService.selectTask(id);
  }

  ngOnDestroy() {
    this._subscriptions.unsubscribe();
  }
}
