import { Component, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { AsyncPipe, NgIf } from '@angular/common';
import { AuthenticationService } from "@task-master-app/features/authentication";

@Component({
  selector: 'tma-navigation',
  standalone: true,
  imports: [
    RouterLink,
    AsyncPipe,
    NgIf,
  ],
  templateUrl: './navigation.component.html',
  styleUrl: './navigation.component.scss'
})
export class NavigationComponent {
  private readonly _authenticationService = inject(AuthenticationService);
  private readonly _router = inject(Router);

  readonly isAuthenticated$ = this._authenticationService.isAuthenticated$;

  logout(event: Event): void {
    event.preventDefault();
    this._authenticationService.logout();
    this._router.navigate(['/taken']);
  }

}
