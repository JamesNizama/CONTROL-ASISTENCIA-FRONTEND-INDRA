import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { enviroment } from 'src/environments/environment';
import { User, UserResponse } from '../models/user.model';

@Injectable({
  providedIn: 'root'
})
export class UserService {
  private readonly URL = enviroment.api;

  constructor(private http: HttpClient) {}

  getCurrentUserInfo(): Observable<UserResponse> {
    return this.http.get<UserResponse>(`${this.URL}/api/users/me`);
  }

  getUserById(id: number): Observable<UserResponse> {
    return this.http.get<UserResponse>(`${this.URL}/api/users/${id}`);
  }

  getUserByUsername(username: string): Observable<UserResponse> {
    return this.http.get<UserResponse>(`${this.URL}/api/users/username?username=${username}`);
  }
}
