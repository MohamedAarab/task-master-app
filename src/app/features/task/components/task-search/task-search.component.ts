import { Component, EventEmitter, inject, OnDestroy, OnInit, Output, ChangeDetectionStrategy } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { Subject, takeUntil } from 'rxjs';
import { TaskFilterModel } from '../../models';
import { AutofocusDirective } from '../../../../shared/directives';

@Component({
  selector: 'tma-task-search',
  standalone: true,
  imports: [ReactiveFormsModule, AutofocusDirective],
  templateUrl: './task-search.component.html',
  styleUrl: './task-search.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class TaskSearchComponent implements OnInit, OnDestroy {
  @Output() filterChange = new EventEmitter<TaskFilterModel>();

  private readonly _formBuilder: FormBuilder = inject(FormBuilder);

  // Form model voor zoekopdracht + filters; defaults tonen alle taken.
  readonly form = this._formBuilder.nonNullable.group({
    query: [''],
    status: ['all'],
    priority: ['all'],
    dueBefore: [''],
  });

  private readonly destroy$ = new Subject<void>();

  ngOnInit(): void {
    // Push elke wijziging door naar de parent zodat filteren reactief blijft.
    this.form.valueChanges
      .pipe(takeUntil(this.destroy$))
      .subscribe(values => this.filterChange.emit(values as TaskFilterModel));

    // Initiale emit zodat er direct gefilterd kan worden.
    this.filterChange.emit(this.form.getRawValue() as TaskFilterModel);
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  resetFilters(): void {
    // Terug naar defaults om de volledige lijst te tonen.
    this.form.reset({
      query: '',
      status: 'all',
      priority: 'all',
      dueBefore: '',
    });
  }
}
