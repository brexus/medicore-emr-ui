import {Injectable} from '@angular/core';
import {ActivatedRouteSnapshot, CanActivate, CanActivateChild, Router, RouterStateSnapshot} from '@angular/router';
import {AuthService} from '../services/auth.service';

@Injectable({
  providedIn: 'root'
})
export class AuthGuard implements CanActivate, CanActivateChild {
  constructor(
    private authService: AuthService,
    private router: Router
  ) {
  }

  async canActivate(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): Promise<boolean> {
    return this.checkAccess(route, state.url);
  }

  async canActivateChild(childRoute: ActivatedRouteSnapshot, state: RouterStateSnapshot): Promise<boolean> {
    return this.checkAccess(childRoute, state.url);
  }

  private async checkAccess(route: ActivatedRouteSnapshot, returnUrl: string): Promise<boolean> {
    if (!this.authService.isLoggedIn()) {
      await this.authService.login({
        redirectUri: `${window.location.origin}${returnUrl}`
      });
      return false;
    }

    const requiredRoles: string[] = route.data['roles'] ?? [];
    if (!requiredRoles.length) {
      return true;
    }

    const hasAnyRequiredRole = requiredRoles.some(role => this.authService.hasRole(role));
    if (hasAnyRequiredRole) {
      return true;
    }

    await this.router.navigate(['/403']);
    return false;
  }
}

