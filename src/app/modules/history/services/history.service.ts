import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, forkJoin, of } from 'rxjs';
import { map, switchMap, catchError } from 'rxjs/operators';
import { enviroment } from 'src/environments/environment';
import { Asistencia } from 'src/app/core/models/asistencia.model';

interface UserBasicInfo {
  id: number;
  nombres: string;
  apellidoPaterno: string;
  apellidoMaterno: string;
}

@Injectable({
  providedIn: 'root'
})
export class HistoryService {

  private readonly URL = enviroment.api;

  constructor(private httpClient: HttpClient) { }

  getAllAsistencias(): Observable<Asistencia[]> {
    return this.httpClient.get<Asistencia[]>(`${this.URL}/api/asistencias`).pipe(
      switchMap(asistencias => {
        if (asistencias.length === 0) {
          return of([]);
        }

        const userIds = [...new Set(asistencias.map(a => a.idUser))];

        // info de usuario
        const userRequests = userIds.map(id =>
          this.httpClient.get<UserBasicInfo>(`${this.URL}/api/users/${id}`).pipe(
            catchError(() => of(null))
          )
        );

        // requests en paralelo
        return forkJoin(userRequests).pipe(
          map(users => {
            
            const userMap = new Map<number, UserBasicInfo>();
            users.forEach(user => {
              if (user) {
                userMap.set(user.id, user);
              }
            });

            
            return asistencias.map(asistencia => {
              const user = userMap.get(asistencia.idUser);
              if (user) {
                const apellidoPaterno = user.apellidoPaterno || '';
                const apellidoMaterno = user.apellidoMaterno || '';
                const apellidos = `${apellidoPaterno} ${apellidoMaterno}`.trim();
                
                return {
                  ...asistencia,
                  nombres: user.nombres || undefined,
                  apellidos: apellidos || undefined
                };
              }
              return asistencia;
            });
          })
        );
      })
    );
  }

  getAsistenciaById(id: number): Observable<Asistencia> {
    return this.httpClient.get<Asistencia>(`${this.URL}/api/asistencias/${id}`);
  }

  createAsistencia(asistencia: Asistencia): Observable<Asistencia> {
    return this.httpClient.post<Asistencia>(`${this.URL}/api/asistencias`, asistencia);
  }

  updateAsistencia(id: number, asistencia: Asistencia): Observable<Asistencia> {
    return this.httpClient.put<Asistencia>(`${this.URL}/api/asistencias/${id}`, asistencia);
  }

  deleteAsistencia(id: number): Observable<void> {
    return this.httpClient.delete<void>(`${this.URL}/api/asistencias/${id}`);
  }
}
