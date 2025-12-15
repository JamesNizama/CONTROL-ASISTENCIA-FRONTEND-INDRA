export interface User {
  id: number;
  username: string;
  enabled: boolean;
  nombres?: string;
  apellidoPaterno?: string;
  apellidoMaterno?: string;
  dni?: string;
  telefono?: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface UserResponse {
  id: number;
  username: string;
  enabled: boolean;
  nombres?: string;
  apellidoPaterno?: string;
  apellidoMaterno?: string;
  dni?: string;
  telefono?: string;
  createdAt?: string;
  updatedAt?: string;
}
