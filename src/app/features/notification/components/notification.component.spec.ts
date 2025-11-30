import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NotificationComponent } from './notification.component';
import { NotificationService } from '@task-master-app/features/notification';

describe('NotificationComponent', () => {
  let component: NotificationComponent;
  let fixture: ComponentFixture<NotificationComponent>;
  let service: NotificationService;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NotificationComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(NotificationComponent);
    component = fixture.componentInstance;
    service = TestBed.inject(NotificationService);
  });

  it('should render message when service emits', () => {
    service.show('Test bericht', 'success', 10);
    fixture.detectChanges();
    const el = fixture.nativeElement.querySelector('.notification');
    expect(el.textContent).toContain('Test bericht');
  });
});
