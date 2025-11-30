import { Component, EventEmitter, Input, Output, ChangeDetectionStrategy } from '@angular/core';
import { DatePipe, NgClass, NgIf } from '@angular/common';
import { TaskModel } from '../../models';

@Component({
  selector: 'tma-task-item',
  standalone: true,
  imports: [NgClass, NgIf, DatePipe],
  templateUrl: './task-item.component.html',
  styleUrl: './task-item.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class TaskItemComponent {
  @Input() task: TaskModel | null = null;
  @Input() highlighted = false;
  @Output() toggle = new EventEmitter<string>();
  @Output() view = new EventEmitter<string>();

  // Checkbox toggelt completion-status naar parent.
  onToggle(): void {
    if (!this.task) {
      return;
    }
    this.toggle.emit(this.task.id);
  }

  // "Details" bubblet de id omhoog zodat router-navigatie elders plaatsvindt.
  onView(): void {
    if (!this.task) {
      return;
    }
    this.view.emit(this.task.id);
  }
}
