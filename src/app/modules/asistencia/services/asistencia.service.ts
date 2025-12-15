import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { enviroment } from 'src/environments/environment';
import { CheckInStatusResponse } from 'src/app/core/models/asistencia.model';

export interface AsistenciaRequest {
  idUser: number;
  fecha: string;
  checkIn: string;
  observacion?: string;
}

export interface CheckOutRequest {
  idUser: number;
  fecha: string;
  checkOut: string;
}

export interface AsistenciaResponse {
  idAsistencia: number;
  idUser: number;
  fecha: string;
  checkIn: string;
  checkOut?: string;
  observacion?: string;
  createdAt: string;
  updatedAt: string;
}

@Injectable({
  providedIn: 'root'
})
export class AsistenciaService {

  private readonly apiUrl = `${enviroment.api}/api/asistencias`;

  constructor(private http: HttpClient) { }

  checkIn(request: AsistenciaRequest): Observable<AsistenciaResponse> {
    return this.http.post<AsistenciaResponse>(
      `${this.apiUrl}/check-in`,
      request
    );
  }

  checkOut(request: CheckOutRequest): Observable<AsistenciaResponse> {
    return this.http.post<AsistenciaResponse>(
      `${this.apiUrl}/check-out`,
      request
    );
  }

  getAsistencias(): Observable<AsistenciaResponse[]> {
    return this.http.get<AsistenciaResponse[]>(this.apiUrl);
  }

  getAsistenciaById(id: number): Observable<AsistenciaResponse> {
    return this.http.get<AsistenciaResponse>(`${this.apiUrl}/${id}`);
  }

  deleteAsistencia(id: number): Observable<AsistenciaResponse> {
    return this.http.delete<AsistenciaResponse>(`${this.apiUrl}/${id}`);
  }

  validarCheckInActual(idUser: number): Observable<CheckInStatusResponse> {
    return this.http.get<CheckInStatusResponse>(
      `${this.apiUrl}/validar/checkin-actual/${idUser}`
    );
  }
}