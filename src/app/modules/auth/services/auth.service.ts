import { Injectable } from '@angular/core';
import { CookieService } from 'ngx-cookie-service';
import { enviroment } from 'src/environments/environment';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { tap } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private readonly URL = enviroment.api;

  constructor(
    private httpClient: HttpClient,
    private cookieService: CookieService
  ) {}

  getCurrentUser(): any {
    const token = this.cookieService.get('token');

    if (!token) return null;

    try {
      const payload = token.split('.')[1];
      const decodedPayload = atob(payload);
      const user = JSON.parse(decodedPayload);

      return user;
    } catch (error) {
      return null;
    }
  }

  getUserId(): number | null {
    const user = this.getCurrentUser();

    const userId =
      user?.userId ||
      user?.id ||
      user?.idUser ||
      user?.idUsuario ||
      user?.ID_USER;

    if (userId) {
      return parseInt(userId, 10);
    }

    return null;
  }

  getToken(): string {
    return this.cookieService.get('token');
  }

  isAuthenticated(): boolean {
    const token = this.cookieService.get('token');
    if (!token) {

      return false;
    }

    // Verificar si el token está expirado
    if (!this.isTokenValid(token)) {
      console.log(
        '🔑 AuthService.isAuthenticated: Token expirado, eliminando...'
      );
      this.logout();
      return false;
    }

    return true;
  }

  isTokenValid(token: string): boolean {
    try {
      const payload = token.split('.')[1];
      const decodedPayload = JSON.parse(atob(payload));

      if (decodedPayload.exp) {
        const expirationDate = new Date(decodedPayload.exp * 1000);
        const now = new Date();

        return now < expirationDate;
      }

      return true;
    } catch (error) {

      return false;
    }
  }

  logout(): void {

    this.cookieService.delete('token', '/');
  }

  sendCredentials(username: string, password: string) {
    const body = new URLSearchParams();
    body.set('username', username);
    body.set('password', password);

    return this.httpClient
      .post(`${this.URL}/auth/login`, body.toString(), {
        headers: new HttpHeaders({
          'Content-Type': 'application/x-www-form-urlencoded',
        }),
        responseType: 'text',
      })
      .pipe(
        tap((response: string) => {
          try {
            const parsed = JSON.parse(response);

            if (parsed.codeStatus && parsed.codeStatus !== 200) {
              throw new Error(parsed.mensaje || 'Credenciales inválidas');
            }
          } catch (e) {
            if (!response.includes('.') || response.split('.').length !== 3) {
              throw new Error('Credenciales inválidas');
            }
          }

          this.cookieService.set('token', response, 1 / 24, '/');

        })
      );
  }
}
