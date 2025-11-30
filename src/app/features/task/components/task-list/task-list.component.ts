import { Component, EventEmitter, Input, Output } from '@angular/core';
import { NgForOf, NgIf } from '@angular/common';
import { TaskItemComponent } from '../task-item';
import { TaskModel } from '../../models';

@Component({
  selector: 'tma-task-list',
  standalone: true,
  imports: [
    NgForOf,
    NgIf,
    TaskItemComponent
  ],
  templateUrl: './task-list.component.html',
  styleUrl: './task-list.component.scss'
})
export class TaskListComponent {
  @Input() tasks: TaskModel[] | null = [];
  @Output() toggle = new EventEmitter<string>();
  @Output() view = new EventEmitter<string>();

  trackById(_: number, task: TaskModel): string {
    return task.id;
  }

  onToggle(taskId: string): void {
    this.toggle.emit(taskId);
  }

  onView(taskId: string): void {
    this.view.emit(taskId);
  }
}
