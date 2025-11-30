import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NavigationComponent } from './navigation.component';
import { AuthenticationService } from '@task-master-app/features/authentication';
import { BehaviorSubject, of } from 'rxjs';
import { Router, ActivatedRoute } from '@angular/router';
import { RouterTestingModule } from '@angular/router/testing';

class AuthStub {
  isAuthenticated$ = new BehaviorSubject<boolean>(false);
  logout = jasmine.createSpy('logout');
}

describe('NavigationComponent', () => {
  let fixture: ComponentFixture<NavigationComponent>;
  let component: NavigationComponent;
  let auth: AuthStub;
  let routerNavigate: jasmine.Spy;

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
    auth = new AuthStub();
    routerNavigate = jasmine.createSpy('navigate');
    await TestBed.configureTestingModule({
      imports: [NavigationComponent, RouterTestingModule],
      providers: [
        { provide: AuthenticationService, useValue: auth },
        { provide: ActivatedRoute, useValue: activatedRouteStub },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(NavigationComponent);
    component = fixture.componentInstance;
    const router = TestBed.inject(Router);
    spyOn(router, 'navigate').and.callFake(routerNavigate);
  });

  it('shows login link when logged out', () => {
    auth.isAuthenticated$.next(false);
    fixture.detectChanges();
    const link = Array.from(fixture.nativeElement.querySelectorAll('a') as NodeListOf<HTMLAnchorElement>)
      .find((el) => el.textContent?.includes('Inloggen'));
    expect(link).toBeTruthy();
  });

  it('shows logout button when logged in and triggers logout', () => {
    auth.isAuthenticated$.next(true);
    fixture.detectChanges();
    const link: HTMLAnchorElement | undefined = Array.from(
      fixture.nativeElement.querySelectorAll('a') as NodeListOf<HTMLAnchorElement>
    ).find((el) => el.textContent?.includes('Uitloggen'));
    expect(link).toBeTruthy();
    link!.click();
    expect(auth.logout).toHaveBeenCalled();
    expect(routerNavigate).toHaveBeenCalledWith(['/taken']);
  });
});
