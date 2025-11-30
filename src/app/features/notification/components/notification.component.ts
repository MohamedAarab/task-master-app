import { Component, inject, ChangeDetectionStrategy } from '@angular/core';
import { AsyncPipe, NgIf } from '@angular/common';
import { NotificationService } from '../services';

@Component({
  selector: 'tma-notification',
  standalone: true,
  imports: [AsyncPipe, NgIf],
  templateUrl: './notification.component.html',
  styleUrls: ['./notification.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class NotificationComponent {
  private readonly _notificationService = inject(NotificationService);
  readonly message$ = this._notificationService.message$;
}
