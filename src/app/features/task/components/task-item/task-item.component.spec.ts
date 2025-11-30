import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TaskItemComponent } from './task-item.component';
import { TaskModel } from '../../models';

describe('TaskItemComponent', () => {
  let component: TaskItemComponent;
  let fixture: ComponentFixture<TaskItemComponent>;

  const task: TaskModel = {
    id: '1',
    title: 'Titel',
    description: 'Desc',
    priority: 'high',
    dueDate: '2025-01-01',
    createdAt: '2025-01-01',
    completed: false,
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TaskItemComponent],
    }).compileComponents();
    fixture = TestBed.createComponent(TaskItemComponent);
    component = fixture.componentInstance;
    component.task = task;
    fixture.detectChanges();
  });

  it('should emit toggle with id', () => {
    const spy = spyOn(component.toggle, 'emit');
    component.onToggle();
    expect(spy).toHaveBeenCalledWith(task.id);
  });

  it('should emit view with id', () => {
    const spy = spyOn(component.view, 'emit');
    component.onView();
    expect(spy).toHaveBeenCalledWith(task.id);
  });
});
