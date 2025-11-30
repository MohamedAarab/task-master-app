import { Component, EventEmitter, inject, Input, OnChanges, Output, SimpleChanges, ChangeDetectionStrategy } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { DatePipe, NgClass, NgIf } from '@angular/common';
import { TaskModel, TaskPriority } from '../../models';

@Component({
  selector: 'tma-task-detail',
  standalone: true,
  imports: [ReactiveFormsModule, NgClass, NgIf, DatePipe],
  templateUrl: './task-detail.component.html',
  styleUrl: './task-detail.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class TaskDetailComponent implements OnChanges {
  @Input() task: TaskModel | null = null;
  @Output() save = new EventEmitter<TaskModel>();
  @Output() toggle = new EventEmitter<string>();
  @Output() remove = new EventEmitter<string>();

  private readonly _formBuilder: FormBuilder = inject(FormBuilder);

  // Reactive form zodat inputs en view synchroon blijven met het geselecteerde task-detail.
  readonly form = this._formBuilder.nonNullable.group({
    title: this._formBuilder.nonNullable.control<string>('', {
      validators: [Validators.required, Validators.minLength(3)],
    }),
    description: this._formBuilder.nonNullable.control<string>(''),
    priority: this._formBuilder.nonNullable.control<TaskPriority>('medium'),
    dueDate: this._formBuilder.nonNullable.control<string>(''),
    completed: this._formBuilder.nonNullable.control<boolean>(false),
  });

  ngOnChanges(changes: SimpleChanges): void {
    // Wanneer een nieuwe taak binnenkomt, de form terugzetten met de huidige waarden.
    if (changes['task'] && this.task) {
      this.form.reset({
        title: this.task.title,
        description: this.task.description,
        priority: this.task.priority,
        dueDate: this._normalizeDate(this.task.dueDate),
        completed: this.task.completed,
      });
    }
  }

  onToggle(): void {
    if (!this.task) {
      return;
    }
    // Form status bijwerken zodat UI en emit overeenkomen.
    this.form.patchValue({ completed: !this.form.value.completed });
    this.toggle.emit(this.task.id);
  }

  onSave(): void {
    if (!this.task || this.form.invalid) {
      return;
    }

    // Emit de samengevoegde data zodat de parent kan opslaan.
    const { title, description, priority, dueDate, completed } = this.form.getRawValue();
    this.save.emit({
      ...this.task,
      title,
      description,
      priority,
      dueDate,
      completed,
    });
  }

  onDelete(): void {
    if (!this.task) {
      return;
    }
    this.remove.emit(this.task.id);
  }

  private _normalizeDate(date: string): string {
    // Zorgt dat de date-input een YYYY-MM-DD waarde krijgt.
    const parsed = new Date(date);
    if (Number.isNaN(parsed.getTime())) {
      return '';
    }
    return parsed.toISOString().split('T')[0];
  }
}
