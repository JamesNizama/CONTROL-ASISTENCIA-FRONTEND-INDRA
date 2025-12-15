import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { enviroment } from '../../../../environments/environment';

export interface CheckInRequest {
  idUser: number;
  fecha: string;
  checkIn: string;
  observacion: string;
  createdAt: string;
  updatedAt: string;
}

export interface CheckInResponse {
  idAsistencia?: number;
  idUser: number;
  fecha: string;
  checkIn: string;
  checkOut?: string;
  observacion: string;
  createdAt: string;
  updatedAt: string;
}

@Injectable({
  providedIn: 'root'
})
export class CheckinService {
  private apiUrl = `${enviroment.api}/api/asistencias`;

  constructor(private http: HttpClient) { }

  checkIn(idUser: number, observacion: string = 'Marcó asistencia'): Observable<CheckInResponse> {
    const now = new Date().toISOString();
    
    const checkInData: CheckInRequest = {
      idUser: idUser,
      fecha: now,
      checkIn: now,
      observacion: observacion,
      createdAt: now,
      updatedAt: now
    };

    return this.http.post<CheckInResponse>(`${this.apiUrl}/check-in`, checkInData);
  }

  checkOut(idUser: number, observacion: string = 'Marcó salida'): Observable<CheckInResponse> {
    const now = new Date().toISOString();
    
    const checkOutData = {
      idUser: idUser,
      checkOut: now,
      observacion: observacion,
      updatedAt: now
    };

    return this.http.post<CheckInResponse>(`${this.apiUrl}/check-out`, checkOutData);
  }

  getLastRecord(idUser: number): Observable<CheckInResponse> {
    return this.http.get<CheckInResponse>(`${this.apiUrl}/user/${idUser}/last`);
  }

  getTodayRecord(idUser: number): Observable<CheckInResponse> {
    return this.http.get<CheckInResponse>(`${this.apiUrl}/user/${idUser}/today`);
  }
}
