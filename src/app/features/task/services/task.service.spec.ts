import { TestBed } from '@angular/core/testing';
import { TaskService } from './task.service';
import { FakeApiService } from './fake-api.service';
import { firstValueFrom } from 'rxjs';

describe('TaskService', () => {
  let service: TaskService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [TaskService, FakeApiService],
    });
    service = TestBed.inject(TaskService);
  });

  it('should expose tasks from fake api', async () => {
    const tasks = await firstValueFrom(service.tasks$);
    expect(tasks.length).toBeGreaterThan(0);
  });

  it('should select a task by id', async () => {
    const tasks = await firstValueFrom(service.tasks$);
    const first = tasks[0];
    service.selectTask(first.id);
    const id = await firstValueFrom(service.selectedTaskId$);
    expect(id).toBe(first.id);
  });

  it('should update a task title', async () => {
    const tasks = await firstValueFrom(service.tasks$);
    const first = tasks[0];
    const updated = await firstValueFrom(service.updateTask(first.id, { title: 'Updated' }));
    expect(updated?.title ?? first.title).toBe('Updated');
  });
});
