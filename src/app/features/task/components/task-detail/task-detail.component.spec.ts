import { ComponentFixture, TestBed } from '@angular/core/testing';
import { SimpleChange } from '@angular/core';
import { TaskDetailComponent } from './task-detail.component';
import { TaskModel } from '../../models';

describe('TaskDetailComponent', () => {
  let fixture: ComponentFixture<TaskDetailComponent>;
  let component: TaskDetailComponent;

  const task: TaskModel = {
    id: '1',
    title: 'Test taak',
    description: 'Desc',
    priority: 'medium',
    dueDate: '2025-01-01',
    createdAt: '2025-01-01',
    completed: false,
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TaskDetailComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(TaskDetailComponent);
    component = fixture.componentInstance;
    component.task = task;
    component.ngOnChanges({
      task: new SimpleChange(null, task, true),
    });
    fixture.detectChanges();
  });

  it('should patch form when task input changes', () => {
    expect(component.form.value.title).toBe(task.title);
  });

  it('should emit toggle', () => {
    const spy = spyOn(component.toggle, 'emit');
    component.onToggle();
    expect(spy).toHaveBeenCalledWith(task.id);
  });

  it('should emit save with merged task', () => {
    const spy = spyOn(component.save, 'emit');
    component.form.patchValue({ title: 'Nieuw' });
    component.onSave();
    expect(spy).toHaveBeenCalled();
    const emitted = spy.calls.mostRecent().args[0] as TaskModel;
    expect(emitted.title).toBe('Nieuw');
  });

  it('should emit remove', () => {
    const spy = spyOn(component.remove, 'emit');
    component.onDelete();
    expect(spy).toHaveBeenCalledWith(task.id);
  });
});
