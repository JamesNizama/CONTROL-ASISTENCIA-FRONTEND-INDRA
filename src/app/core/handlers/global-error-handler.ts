import { ErrorHandler, Injectable } from '@angular/core';
import { LoggingService } from 'src/app/shared/services/logging.service';

@Injectable()
export class GlobalErrorHandler implements ErrorHandler {
  
  constructor(private loggingService: LoggingService) {}

  handleError(error: any): void {
    // Log del error global
    this.loggingService.logError(error);
    
  }
}
