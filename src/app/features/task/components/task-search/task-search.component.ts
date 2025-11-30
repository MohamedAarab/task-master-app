import { Component, EventEmitter, inject, OnDestroy, OnInit, Output } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { Subject, takeUntil } from 'rxjs';
import { TaskFilterModel } from '../../models';
import { AutofocusDirective } from '../../../../shared/directives';

@Component({
  selector: 'tma-task-search',
  standalone: true,
  imports: [ReactiveFormsModule, AutofocusDirective],
  templateUrl: './task-search.component.html',
  styleUrl: './task-search.component.scss'
})
export class TaskSearchComponent implements OnInit, OnDestroy {
  @Output() filterChange = new EventEmitter<TaskFilterModel>();

  private readonly _formBuilder: FormBuilder = inject(FormBuilder);

  readonly form = this._formBuilder.nonNullable.group({
    query: [''],
    status: ['all'],
    priority: ['all'],
    dueBefore: [''],
  });

  private readonly destroy$ = new Subject<void>();

  ngOnInit(): void {
    this.form.valueChanges
      .pipe(takeUntil(this.destroy$))
      .subscribe(values => this.filterChange.emit(values as TaskFilterModel));

    this.filterChange.emit(this.form.getRawValue() as TaskFilterModel);
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  resetFilters(): void {
    this.form.reset({
      query: '',
      status: 'all',
      priority: 'all',
      dueBefore: '',
    });
  }
}
