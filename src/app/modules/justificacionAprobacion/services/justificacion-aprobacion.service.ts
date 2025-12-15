import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { enviroment } from 'src/environments/environment';

export interface SolicitudJustificacionRequest {
  idUser: number;
  fechaSolicitud: string;
  tipo: string;
  motivo: string;
}

export interface ResponderJustificacionRequest {
  idJustificacion: number;
  estado: string; // APROBADO, RECHAZADO, PENDIENTE
  usuarioAccion: string;
  observacion?: string;
}

export interface JustificacionResponse {
  idJustificacion: number;
  idUser: number;
  tipo: string;
  motivo: string;
  estado: string;
  fechaSolicitud: string;
  fechaRespuesta?: string;
  createdAt: string;
  updatedAt: string;
}

@Injectable({
  providedIn: 'root'
})
export class JustificacionAprobacionService {

  private readonly apiUrl = `${enviroment.api}/api/justificaciones`;

  constructor(private http: HttpClient) { }

  solicitarJustificacion(request: SolicitudJustificacionRequest): Observable<JustificacionResponse> {
    return this.http.post<JustificacionResponse>(`${this.apiUrl}/solicitar`, request);
  }

  responderJustificacion(request: ResponderJustificacionRequest): Observable<JustificacionResponse> {
    return this.http.post<JustificacionResponse>(`${this.apiUrl}/responder`, request);
  }

  listarJustificaciones(): Observable<JustificacionResponse[]> {
    return this.http.get<JustificacionResponse[]>(this.apiUrl);
  }

  getJustificacionById(id: number): Observable<JustificacionResponse> {
    return this.http.get<JustificacionResponse>(`${this.apiUrl}/${id}`);
  }

  deleteJustificacion(id: number): Observable<JustificacionResponse> {
    return this.http.delete<JustificacionResponse>(`${this.apiUrl}/${id}`);
  }
}

