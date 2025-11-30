import { ComponentFixture, TestBed } from '@angular/core/testing';
import { LoginPage } from './login.page';
import { AuthenticationService } from '../../services';
import { Router, ActivatedRoute } from '@angular/router';
import { RouterTestingModule } from '@angular/router/testing';
import { of } from 'rxjs';

describe('LoginPage', () => {
  let fixture: ComponentFixture<LoginPage>;
  let component: LoginPage;
  let authMock: any;
  let routerMock: any;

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
    authMock = {
      login: jasmine.createSpy('login').and.returnValue(true),
    };
    routerMock = { navigate: jasmine.createSpy('navigate') };

    await TestBed.configureTestingModule({
      imports: [LoginPage, RouterTestingModule],
      providers: [
        { provide: AuthenticationService, useValue: authMock },
        { provide: ActivatedRoute, useValue: activatedRouteStub },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(LoginPage);
    component = fixture.componentInstance;
    const router = TestBed.inject(Router);
    spyOn(router, 'navigate').and.callFake(routerMock.navigate);
    fixture.detectChanges();
  });

  it('navigates after successful login', () => {
    component.onSubmit();
    expect(authMock.login).toHaveBeenCalled();
    expect(routerMock.navigate).toHaveBeenCalledWith(['/taken']);
  });

  it('sets form error on failed login', () => {
    authMock.login.and.returnValue(false);
    component.onSubmit();
    expect(component.form.errors).toEqual({ invalid: true });
  });
});
