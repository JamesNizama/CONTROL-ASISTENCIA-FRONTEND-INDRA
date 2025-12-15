import { Injectable } from '@angular/core';
import { Subject, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class MessageService {
  
  private messageSource: Subject<string> = new Subject<string>();
  message$: Observable<string> = this.messageSource.asObservable();

  constructor() { }

  sendMessage(message: string): void {
    this.messageSource.next(message);
  }

  clearMessage(): void {
    this.messageSource.next('');
  }
}
