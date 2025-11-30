import { Component, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { AsyncPipe } from '@angular/common';
import { TaskListComponent } from '../../components';
import { TaskService } from '../../services/task.service';

@Component({
  selector: 'tma-task-list-page',
  standalone: true,
  imports: [
    TaskListComponent,
    RouterLink,
    AsyncPipe
  ],
  templateUrl: './task-list.page.html',
  styleUrl: './task-list.page.scss'
})
export class TaskListPage {
  private readonly _taskService: TaskService = inject(TaskService);
  private readonly _router: Router = inject(Router);

  readonly tasks$ = this._taskService.tasks$;

  onToggle(taskId: string): void {
    this._taskService.toggleCompleted(taskId);
  }

  onView(taskId: string): void {
    this._taskService.selectTask(taskId);
    this._router.navigate(['/taken', taskId]);
  }
}
