import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthenticationService } from '@task-master-app/features/authentication';

export const authenticationGuard: CanActivateFn = () => {
  const auth = inject(AuthenticationService);
  const router = inject(Router);

  if (auth.getSnapshot()) {
    return true;
  }

  return router.createUrlTree(['/login']);
};
