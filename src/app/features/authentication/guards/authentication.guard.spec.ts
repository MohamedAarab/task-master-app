import { Router, UrlTree } from '@angular/router';
import { AuthenticationService } from '../services/authentication.service';
import { authenticationGuard } from './authentication.guard';
import { ActivatedRouteSnapshot, RouterStateSnapshot } from '@angular/router';
import { TestBed } from '@angular/core/testing';

describe('authenticationGuard', () => {
  let auth: AuthenticationService;
  let navigateUrl: UrlTree | null = null;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        AuthenticationService,
        {
          provide: Router,
          useValue: { createUrlTree: (url: string[]) => (navigateUrl = new UrlTree()) },
        },
      ],
    });
    auth = TestBed.inject(AuthenticationService);
    navigateUrl = null;
  });

  const route = {} as ActivatedRouteSnapshot;
  const state = {} as RouterStateSnapshot;

  it('allows navigation when authenticated', () => {
    auth.login('Test', 'Test');
    const result = TestBed.runInInjectionContext(() => authenticationGuard(route, state));
    expect(result).toBeTrue();
  });

  it('redirects to login when not authenticated', () => {
    const result = TestBed.runInInjectionContext(() => authenticationGuard(route, state));
    expect(result instanceof UrlTree).toBeTrue();
    expect(navigateUrl).not.toBeNull();
  });
});
