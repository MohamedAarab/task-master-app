import { TestBed } from '@angular/core/testing';
import { AuthenticationService } from './authentication.service';

describe('AuthenticationService', () => {
  let service: AuthenticationService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(AuthenticationService);
  });

  it('should default to logged out', () => {
    expect(service.getSnapshot()).toBeFalse();
  });

  it('should login with correct credentials', () => {
    const accepted = service.login('Test', 'Test');
    expect(accepted).toBeTrue();
    expect(service.getSnapshot()).toBeTrue();
  });

  it('should not login with wrong credentials', () => {
    const accepted = service.login('foo', 'bar');
    expect(accepted).toBeFalse();
    expect(service.getSnapshot()).toBeFalse();
  });

  it('should logout and clear state', () => {
    service.login('Test', 'Test');
    service.logout();
    expect(service.getSnapshot()).toBeFalse();
  });
});
