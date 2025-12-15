import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { enviroment } from 'src/environments/environment';

export interface HorarioUsuarioRequest {
  horaEntrada: string;
  horaSalida: string;
  idUser: number;
  toleranciaMin?: number;
  estado: string;
  fecha: string;
  observacion?: string;
}

export interface HorarioUsuarioResponse {
  idHorario: number;
  horaEntrada: string;
  horaSalida: string;
  idUser: number;
  toleranciaMin: number;
  estado: string;
  fecha: string;
  observacion: string;
  createdAt: string;
  updatedAt: string;
}

@Injectable({
  providedIn: 'root'
})
export class HorarioService {
  
  private readonly apiUrl = `${enviroment.api}/api/horarios-usuario`;

  constructor(private http: HttpClient) {}

  crearHorario(horario: HorarioUsuarioRequest): Observable<HorarioUsuarioResponse> {
    return this.http.post<HorarioUsuarioResponse>(this.apiUrl, horario);
  }
}
