import { Injectable } from '@angular/core';
import {
  HttpRequest,
  HttpHandler,
  HttpEvent,
  HttpInterceptor,
  HttpErrorResponse
} from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { LoggingService } from 'src/app/shared/services/logging.service';
import { Router } from '@angular/router';

@Injectable()
export class HttpErrorInterceptor implements HttpInterceptor {

  constructor(
    private loggingService: LoggingService,
    private router: Router
  ) {}

  intercept(request: HttpRequest<unknown>, next: HttpHandler): Observable<HttpEvent<unknown>> {
    return next.handle(request).pipe(
      catchError((error: HttpErrorResponse) => {

        this.loggingService.logHttpError(error);


        switch (error.status) {
          case 400:
            console.error('❌ Bad Request (400):', error.error);
            break;
          case 401:
            console.error('❌ No autorizado (401)');

            break;
          case 404:
            console.error('❌ Recurso no encontrado (404):', error.url);
            break;
          case 500:
            console.error('❌ Error interno del servidor (500)');
            break;
          default:
            console.error('❌ Error HTTP:', error.status);
        }

        return throwError(() => error);
      })
    );
  }
}
