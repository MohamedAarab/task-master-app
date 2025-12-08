import { Component, EventEmitter, inject, OnDestroy, OnInit, Output, ChangeDetectionStrategy } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { Subject, Subscription, takeUntil } from 'rxjs';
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
  private readonly _subscriptions: Subscription = new Subscription();

  // Form model voor zoekopdracht + filters; defaults tonen alle taken.
  readonly form = this._formBuilder.nonNullable.group({
    query: [''],
    status: ['all'],
    priority: ['all'],
    dueBefore: [''],
  });


  ngOnInit(): void {
    // Push elke wijziging door naar de parent zodat filteren reactief blijft.
    this._subscriptions.add(this.form.valueChanges
      .subscribe(values => this.filterChange.emit(values as TaskFilterModel)));

    // Initiale emit zodat er direct gefilterd kan worden.
    this.filterChange.emit(this.form.getRawValue() as TaskFilterModel);
  }

  ngOnDestroy(): void {
    this._subscriptions.unsubscribe();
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
