import { TestBed } from '@angular/core/testing';
import { FakeApiService } from './fake-api.service';
import { firstValueFrom } from 'rxjs';

describe('FakeApiService', () => {
  let service: FakeApiService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(FakeApiService);
  });

  it('should return seeded tasks', async () => {
    const tasks = await firstValueFrom(service.getTasks());
    expect(tasks.length).toBeGreaterThan(0);
  });

  it('should create a new task', async () => {
    const newTask = await firstValueFrom(service.createTask({ title: 'Nieuwe taak' }));
    expect(newTask.id).toBeTruthy();
    const tasks = await firstValueFrom(service.getTasks());
    expect(tasks.find(t => t.id === newTask.id)).toBeTruthy();
  });

  it('should toggle completion', async () => {
    const tasks = await firstValueFrom(service.getTasks());
    const first = tasks[0];
    const updated = await firstValueFrom(service.toggleCompleted(first.id));
    expect(updated?.completed).toBe(!first.completed);
  });
});
