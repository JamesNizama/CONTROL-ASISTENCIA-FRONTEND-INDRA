import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { enviroment } from 'src/environments/environment';

export interface SolicitudJustificacionRequest {
  idUser: number;
  fechaSolicitud: string; 
  tipo: string; // MEDICA, PERSONAL, LABORAL, OTRA
  motivo: string;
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

export interface RespuestaJustificacionRequest {
  idJustificacion: number;
  estado: string;
  usuarioAccion: string;
  observacion?: string;
}

@Injectable({
  providedIn: 'root'
})
export class JustificacionSolicitudService {

  private readonly apiUrl = `${enviroment.api}/api/justificaciones`;

  constructor(private http: HttpClient) { }

  solicitarJustificacion(request: SolicitudJustificacionRequest): Observable<JustificacionResponse> {
    return this.http.post<JustificacionResponse>(`${this.apiUrl}/solicitar`, request);
  }

  listarJustificaciones(): Observable<JustificacionResponse[]> {
    return this.http.get<JustificacionResponse[]>(this.apiUrl);
  }

  getJustificacionById(id: number): Observable<JustificacionResponse> {
    return this.http.get<JustificacionResponse>(`${this.apiUrl}/${id}`);
  }

  responderJustificacion(request: RespuestaJustificacionRequest): Observable<JustificacionResponse> {
    return this.http.post<JustificacionResponse>(`${this.apiUrl}/responder`, request);
  }

  deleteJustificacion(id: number): Observable<JustificacionResponse> {
    return this.http.delete<JustificacionResponse>(`${this.apiUrl}/${id}`);
  }
}
