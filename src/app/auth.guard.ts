import { Injectable } from '@angular/core';
import { CanActivate, ActivatedRouteSnapshot, Router, RouterStateSnapshot } from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class AuthGuard implements CanActivate {

  constructor(private router: Router) {}

  canActivate(
    next: ActivatedRouteSnapshot,
    state: RouterStateSnapshot): boolean {
    if (typeof window === 'undefined') {
      // `localStorage` is not available in the server environment
      return false;
    }

    const token = localStorage.getItem('token');
    const userRole = localStorage.getItem('role');
    const roles = next.data['roles'] as Array<string>;

    if (token && (!roles || roles.includes(userRole!))) {
      return true;
    } else {
      this.router.navigate(['/login']);
      return false;
    }
  }
}
