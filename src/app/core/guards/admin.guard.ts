import { Injectable } from '@angular/core';
import { ActivatedRouteSnapshot, CanActivate, Router, RouterStateSnapshot, UrlTree } from '@angular/router';
import { Observable } from 'rxjs';
import { AuthService } from 'src/app/modules/auth/services/auth.service';

@Injectable({
  providedIn: 'root'
})
export class AdminGuard implements CanActivate {
  
  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  canActivate(
    route: ActivatedRouteSnapshot,
    state: RouterStateSnapshot): Observable<boolean | UrlTree> | Promise<boolean | UrlTree> | boolean | UrlTree {
    
    const user = this.authService.getCurrentUser();
    
    if (!user) {
      this.router.navigate(['/auth']);
      return false;
    }

    // Verificar si es administrador
    const role = user.role || user.roles;
    let isAdmin = false;

    if (typeof role === 'string') {
      isAdmin = role === 'ADMIN' || role === 'ROLE_ADMIN' || role.toUpperCase().includes('ADMIN');
    } else if (Array.isArray(role)) {
      isAdmin = role.some(r => r === 'ADMIN' || r === 'ROLE_ADMIN' || r.toUpperCase().includes('ADMIN'));
    }

    if (!isAdmin) {
      // Si no es admin
      this.router.navigate(['/asistencia']);
      return false;
    }

    return true;
  }
}
