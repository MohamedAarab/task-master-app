import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TaskListComponent } from './task-list.component';
import { TaskModel } from '../../models';

describe('TaskListComponent', () => {
  let component: TaskListComponent;
  let fixture: ComponentFixture<TaskListComponent>;

  const tasks: TaskModel[] = [
    { id: '1', title: 'A', description: '', priority: 'low', dueDate: '2025-01-01', createdAt: '2025-01-01', completed: false },
    { id: '2', title: 'B', description: '', priority: 'low', dueDate: '2025-01-01', createdAt: '2025-01-01', completed: true },
  ];

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TaskListComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(TaskListComponent);
    component = fixture.componentInstance;
    component.tasks = tasks;
    fixture.detectChanges();
  });

  it('should render tasks', () => {
    const items = fixture.nativeElement.querySelectorAll('tma-task-item');
    expect(items.length).toBe(2);
  });

  it('should emit toggle', () => {
    const spy = spyOn(component.toggle, 'emit');
    component.onToggle('1');
    expect(spy).toHaveBeenCalledWith('1');
  });
});
