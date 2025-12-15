import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { CookieService } from 'ngx-cookie-service';

const isTokenValid = (token: string): boolean => {
  try {
    // Decodificar el payload del JWT
    const payload = token.split('.')[1];
    const decodedPayload = JSON.parse(atob(payload));
    
    // Verificar si tiene fecha de expiración
    if (decodedPayload.exp) {
      const expirationDate = new Date(decodedPayload.exp * 1000);
      const now = new Date();
      
      if (now >= expirationDate) {
        return false;
      }
      return true;
    }
    
    // Si no tiene exp, considerar válido
    return true;
  } catch (error) {

    return false;
  }
};

const checksesion = (): boolean => {
  try {
    const cookieService = inject(CookieService);
    const token = cookieService.check('token');
    return token;
  } catch (error) {
    return false;
  }
};

export const sessionGuard: CanActivateFn = (route, state) => {
  
  const cookieService = inject(CookieService);
  const router = inject(Router);
  
  // Verificar si existe el token
  const hasToken = cookieService.check('token');
  
  if (!hasToken) {
    router.navigate(['/', 'auth', 'login']);
    return false;
  }
  
  // Obtener el valor del token
  const tokenValue = cookieService.get('token');
  
  // Validar si el token es válido y no está expirado
  if (!isTokenValid(tokenValue)) {

    cookieService.delete('token', '/');
    router.navigate(['/', 'auth', 'login']);
    return false;
  }

  return true;
};