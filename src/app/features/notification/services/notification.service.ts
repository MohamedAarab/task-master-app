import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, timer } from 'rxjs';
import { tap } from 'rxjs/operators';

export type NotificationType = 'info' | 'success' | 'danger';

export interface NotificationMessage {
  text: string;
  type: NotificationType;
}

@Injectable({ providedIn: 'root' })
export class NotificationService {
  private readonly _message$ = new BehaviorSubject<NotificationMessage | null>(null);

  readonly message$: Observable<NotificationMessage | null> = this._message$.asObservable();

  // Toon kort bericht en maak het daarna weer leeg.
  show(text: string, type: NotificationType = 'info', durationMs = 2400): void {
    this._message$.next({ text, type });
    timer(durationMs)
      .pipe(tap(() => this._message$.next(null)))
      .subscribe();
  }
}
