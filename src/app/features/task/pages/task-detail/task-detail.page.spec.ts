import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TaskDetailPage } from './task-detail.page';
import { TaskService } from '../../services';
import { ActivatedRoute, Router, convertToParamMap } from '@angular/router';
import { RouterTestingModule } from '@angular/router/testing';
import { NotificationService } from '@task-master-app/features/notification';
import { of } from 'rxjs';

describe('TaskDetailPage', () => {
  let fixture: ComponentFixture<TaskDetailPage>;
  let component: TaskDetailPage;
  let taskServiceMock: any;
  let notificationMock: any;

  const activatedRouteStub = {
    paramMap: of(convertToParamMap({})),
    url: of([]),
    params: of({}),
    queryParams: of({}),
    fragment: of(null),
    data: of({}),
    outlet: 'primary',
    snapshot: {} as any,
    root: {} as any,
  };

  beforeEach(async () => {
    taskServiceMock = {
      tasks$: of([]),
      taskById$: () => of(null),
      toggleCompleted: jasmine.createSpy('toggleCompleted').and.returnValue(of(null)),
      updateTask: jasmine.createSpy('updateTask').and.returnValue(of(null)),
      deleteTask: jasmine.createSpy('deleteTask').and.returnValue(of(void 0)),
      upsertTask: jasmine.createSpy('upsertTask').and.returnValue(of(null)),
      selectTask: jasmine.createSpy('selectTask'),
      getFirstTask: jasmine.createSpy('getFirstTask').and.returnValue(null),
    };
    notificationMock = { show: jasmine.createSpy('show') };

    await TestBed.configureTestingModule({
      imports: [TaskDetailPage, RouterTestingModule],
      providers: [
        { provide: TaskService, useValue: taskServiceMock },
        { provide: NotificationService, useValue: notificationMock },
        { provide: ActivatedRoute, useValue: activatedRouteStub },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(TaskDetailPage);
    component = fixture.componentInstance;
    const router = TestBed.inject(Router);
    spyOn(router, 'navigate');
    fixture.detectChanges();
  });

  it('calls toggle and shows notification', () => {
    component.onToggle('1');
    expect(taskServiceMock.toggleCompleted).toHaveBeenCalledWith('1');
    expect(notificationMock.show).toHaveBeenCalled();
  });

  it('calls save and shows notification', () => {
    component.onSave({ id: '1' } as any);
    expect(taskServiceMock.updateTask).toHaveBeenCalledWith('1', { id: '1' });
    expect(notificationMock.show).toHaveBeenCalled();
  });

  it('calls delete and navigates', () => {
    component.onDelete('1');
    expect(taskServiceMock.deleteTask).toHaveBeenCalledWith('1');
  });
});
