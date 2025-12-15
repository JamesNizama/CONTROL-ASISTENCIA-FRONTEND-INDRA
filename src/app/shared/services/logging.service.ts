import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class LoggingService {

  constructor() { }

  logError(error: any): void {
    console.error('[LOG] Error Global', {
      message: error.message || error,
      stack: error.stack,
      timestamp: new Date().toISOString()
    });
  }

  logHttpError(error: any): void {
    console.error('[LOG] Http Error', {
      message: error.message,
      status: error.status,
      url: error.url,
      timestamp: new Date().toISOString()
    });
  }

}
