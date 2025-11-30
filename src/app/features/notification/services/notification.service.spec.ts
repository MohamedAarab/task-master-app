import { fakeAsync, tick } from '@angular/core/testing';
import { NotificationService } from './notification.service';

describe('NotificationService', () => {
  let service: NotificationService;

  beforeEach(() => {
    service = new NotificationService();
  });

  it('should emit a message and clear after duration', fakeAsync(() => {
    let message: any = null;
    service.message$.subscribe(m => (message = m));

    service.show('Hallo', 'info', 1000);
    expect(message?.text).toBe('Hallo');
    tick(1000);
    expect(message).toBeNull();
  }));
});
