export interface Asistencia {
  idAsistencia?: number; 
  idUser: number; 
  nombres?: string;
  apellidos?: string;
  fecha: string | null; 
  checkIn: string | null; 
  checkOut: string | null; 
  observacion: string | null; 
  estado: string | null; 
  createdAt?: string | null; 
  updatedAt?: string | null; 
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

export interface CheckInStatusResponse {
  idUser: number;
  tieneCheckInHoy: boolean;
  checkIn?: string;
  checkOut?: string;
}
