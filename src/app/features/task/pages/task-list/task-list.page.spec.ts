import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TaskListPage } from './task-list.page';
import { TaskService } from '../../services';
import { Router, ActivatedRoute } from '@angular/router';
import { RouterTestingModule } from '@angular/router/testing';
import { NotificationService } from '@task-master-app/features/notification';
import { of } from 'rxjs';

describe('TaskListPage', () => {
  let fixture: ComponentFixture<TaskListPage>;
  let component: TaskListPage;
  let taskServiceMock: any;
  let routerMock: any;
  let notificationMock: any;

  const activatedRouteStub = {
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
      toggleCompleted: jasmine.createSpy('toggleCompleted').and.returnValue(of(null)),
      selectTask: jasmine.createSpy('selectTask'),
    };
    routerMock = { navigate: jasmine.createSpy('navigate') };
    notificationMock = { show: jasmine.createSpy('show') };

    await TestBed.configureTestingModule({
      imports: [TaskListPage, RouterTestingModule],
      providers: [
        { provide: TaskService, useValue: taskServiceMock },
        { provide: ActivatedRoute, useValue: activatedRouteStub },
        { provide: NotificationService, useValue: notificationMock },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(TaskListPage);
    component = fixture.componentInstance;
    const router = TestBed.inject(Router);
    spyOn(router, 'navigate').and.callFake(routerMock.navigate);
    fixture.detectChanges();
  });

  it('delegates toggle to service and shows notification', () => {
    component.onToggle('1');
    expect(taskServiceMock.toggleCompleted).toHaveBeenCalledWith('1');
    expect(notificationMock.show).toHaveBeenCalled();
  });

  it('navigates to detail on view', () => {
    component.onView('1');
    expect(taskServiceMock.selectTask).toHaveBeenCalledWith('1');
    expect(routerMock.navigate).toHaveBeenCalledWith(['/taken', '1']);
  });
});
