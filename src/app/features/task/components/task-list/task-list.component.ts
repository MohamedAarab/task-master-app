import { Component, EventEmitter, Input, Output, ChangeDetectionStrategy } from '@angular/core';
import { NgForOf, NgIf } from '@angular/common';
import { TaskItemComponent } from '../task-item';
import { TaskFilterModel, TaskModel } from '../../models';
import { HighlightTaskPipe } from '../../../../shared/pipes';

@Component({
  selector: 'tma-task-list',
  standalone: true,
  imports: [
    NgForOf,
    NgIf,
    TaskItemComponent,
    HighlightTaskPipe
  ],
  templateUrl: './task-list.component.html',
  styleUrl: './task-list.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class TaskListComponent {
  @Input() tasks: TaskModel[] | null = [];
  @Input() filters: TaskFilterModel | null = null;
  @Output() toggle = new EventEmitter<string>();
  @Output() view = new EventEmitter<string>();

  // Gebruik trackBy voor minder DOM-churn bij updates.
  trackById(_: number, task: TaskModel): string {
    return task.id;
  }

  // Bubble events naar de page zodat state/route daar afgehandeld worden.
  onToggle(taskId: string): void {
    this.toggle.emit(taskId);
  }

  onView(taskId: string): void {
    this.view.emit(taskId);
  }
}
