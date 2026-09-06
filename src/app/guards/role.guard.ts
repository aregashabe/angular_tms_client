import { inject } from '@angular/core';
import {
  Router,
  CanActivateFn
} from '@angular/router';

import { AuthService } from '../services/auth.service';

export const roleGuard = (
  requiredRole: string
): CanActivateFn => {

  return () => {

    const auth = inject(AuthService);
    const router = inject(Router);

    // Make sure authentication is restored
    if (!auth.currentUser()) {
      auth.restoreUser();
    }

    const user = auth.currentUser();

    console.log('========================');
    console.log('ROLE GUARD');
    console.log('USER:', user);
    console.log('REQUIRED ROLE:', requiredRole);
    console.log('========================');

    // Not logged in
    if (!user) {

      console.log(
        'NO USER → LOGIN'
      );

      return router.createUrlTree([
        '/login'
      ]);
    }

    // Correct role
    if (auth.hasRole(requiredRole)) {

      console.log(
        'ACCESS GRANTED'
      );

      return true;
    }

    // Wrong role
    console.log(
      'WRONG ROLE → UNAUTHORIZED'
    );

    return router.createUrlTree([
      '/unauthorized'
    ]);
  };
};

