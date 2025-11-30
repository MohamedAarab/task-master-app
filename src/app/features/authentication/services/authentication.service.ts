import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class AuthenticationService {
  // Houdt de sessiestatus enkel in-memory.
  private readonly _isAuthenticated$ = new BehaviorSubject<boolean>(false);

  readonly isAuthenticated$: Observable<boolean> = this._isAuthenticated$.asObservable();

  login(username: string, password: string): boolean {
    const accepted = username === 'Test' && password === 'Test';
    this._isAuthenticated$.next(accepted);
    return accepted;
  }

  logout(): void {
    this._isAuthenticated$.next(false);
  }

  getSnapshot(): boolean {
    return this._isAuthenticated$.getValue();
  }
}
