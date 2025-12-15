import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { AsistenciaService, AsistenciaRequest, CheckOutRequest } from '../../services/asistencia.service';
import { AuthService } from 'src/app/modules/auth/services/auth.service';
import { UserService } from 'src/app/core/services/user.service';
import { HistoryService } from 'src/app/modules/history/services/history.service';
import { Asistencia } from 'src/app/core/models/asistencia.model';

@Component({
  selector: 'app-asistencia-pages',
  templateUrl: './asistencia-pages.component.html',
  styleUrls: ['./asistencia-pages.component.css']
})
export class AsistenciaPagesComponent implements OnInit {

  asistenciaForm: FormGroup;
  loading = false;
  message = '';
  messageType: 'success' | 'error' = 'success';
  currentUser = '';
  currentDate = '';
  currentTime = '';
  tieneCheckInHoy = false; 
  verificandoEstado = true; 
  horaEntrada = '--:--:--'; 
  horaSalida = '--:--:--'; 

  constructor(
    private fb: FormBuilder,
    private asistenciaService: AsistenciaService,
    private authService: AuthService,
    private userService: UserService,
    private historyService: HistoryService
  ) {
    this.asistenciaForm = this.fb.group({
      idUser: ['', [Validators.required, Validators.min(1)]],
      observacion: ['']
    });
  }

  ngOnInit(): void {
    this.loadUserInfo();
    this.updateDateTime();
    setInterval(() => this.updateDateTime(), 1000);
  }

  loadUserInfo(): void {
    // Obtener del token
    const tokenUser = this.authService.getCurrentUser();
    const tokenUserId = this.authService.getUserId();
    
    // Consultar usuario del backend
    this.userService.getCurrentUserInfo().subscribe({
      next: (user) => {       

        if (user.nombres && user.apellidoPaterno) {
          this.currentUser = `${user.nombres} ${user.apellidoPaterno}`;
        } else {
          this.currentUser = user.username;
        }
        

        if (user.id) {
          this.asistenciaForm.patchValue({ idUser: user.id });
         

          this.verificarEstadoCheckIn(user.id);
        } else {
          console.error(' No se recibió el ID del usuario del backend');

          if (tokenUserId) {
            this.asistenciaForm.patchValue({ idUser: tokenUserId });
            this.verificarEstadoCheckIn(tokenUserId);
          }
        }
      },
      error: (error) => {
        console.error(' Error al cargar información del usuario:', error);
        console.error('Error status:', error.status);
        console.error('Error message:', error.message);
        
        if (tokenUser) {
          this.currentUser = tokenUser.sub || tokenUser.username || tokenUser.email || 'Usuario';
        }
        
        if (tokenUserId) {
          this.asistenciaForm.patchValue({ idUser: tokenUserId });
          this.verificarEstadoCheckIn(tokenUserId);
        } else {
          console.error(' No se pudo obtener el ID del usuario del token');
          console.error('Campos disponibles en el token:', Object.keys(tokenUser || {}));
          this.showMessage('Error: No se pudo obtener el ID del usuario. Por favor, inicie sesión nuevamente.', 'error');
          this.verificandoEstado = false;
        }
      }
    });
  }

  verificarEstadoCheckIn(idUser: number): void {
    this.verificandoEstado = true;
    
    // Obtener asistencias del usuario
    this.historyService.getAllAsistencias().subscribe({
      next: (asistencias: Asistencia[]) => {
        
        // formato ISO
        const hoy = new Date();
        const fechaHoy = hoy.toISOString().split('T')[0];
        
        // Filtrar asistencias
        const asistenciaHoy = asistencias.find((asistencia) => {
          const fechaAsistencia = asistencia.fecha ? asistencia.fecha.split('T')[0] : null;
          return asistencia.idUser === idUser && fechaAsistencia === fechaHoy;
        });
        
        if (asistenciaHoy) {
 
          this.tieneCheckInHoy = asistenciaHoy.checkIn !== null;
          
          // Actualizar hora
          if (asistenciaHoy.checkIn) {
            this.horaEntrada = this.formatearHora(asistenciaHoy.checkIn);
          } else {
            this.horaEntrada = '--:--:--';
          }
          
          if (asistenciaHoy.checkOut) {
            this.horaSalida = this.formatearHora(asistenciaHoy.checkOut);
          } else {
            this.horaSalida = '--:--:--';
          }
        } else {
          // Sin registro de hoy
          this.tieneCheckInHoy = false;
          this.horaEntrada = '--:--:--';
          this.horaSalida = '--:--:--';
        }
        
        this.verificandoEstado = false;
      },
      error: (error) => {
        console.error(' Error al obtener asistencias:', error);
        this.verificandoEstado = false;
        // Mostrar botón de entrada
        this.tieneCheckInHoy = false;
        this.horaEntrada = '--:--:--';
        this.horaSalida = '--:--:--';
      }
    });
  }

  updateDateTime(): void {
    const now = new Date();
    this.currentDate = now.toLocaleDateString('es-ES', { day: '2-digit', month: '2-digit', year: 'numeric' });
    this.currentTime = now.toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
  }

  onCheckIn(): void {
  
    if (this.asistenciaForm.invalid) {
      console.error(' Form is invalid:', this.asistenciaForm.value);
      this.showMessage('Por favor complete el ID de usuario. Intente iniciar sesión nuevamente.', 'error');
      return;
    }

    const userId = this.asistenciaForm.value.idUser;
    
    if (!userId || userId <= 0) {
      this.showMessage('Error: ID de usuario inválido. Por favor, inicie sesión nuevamente.', 'error');
      return;
    }

    this.loading = true;
    this.message = '';

    const now = new Date();
    // Convertir a hora local de Perú 
    const localDateTime = this.getLocalDateTime(now);
    
    const request: AsistenciaRequest = {
      idUser: userId,
      fecha: localDateTime,
      checkIn: localDateTime,
      observacion: this.asistenciaForm.value.observacion || 'Check-in registrado'
    };

    this.asistenciaService.checkIn(request).subscribe({
      next: (response: any) => {
        this.loading = false;
        
        
        if (response.codeStatus && response.codeStatus !== 200 && response.codeStatus !== 201) {
          const warningMsg = response.mensaje || 'No se pudo registrar la entrada';
          this.showMessage(warningMsg, 'error');
        } else {
          
          this.showMessage('¡Entrada registrada exitosamente!', 'success');
          this.asistenciaForm.patchValue({ observacion: '' });
          
          // Actualizar hora de entrada
          if (response.checkIn) {
            this.horaEntrada = this.formatearHora(response.checkIn);
          }
          
          // Actualizar estado del botón
          this.verificarEstadoCheckIn(userId);
        }
      },
      error: (error) => {
        console.error(' Error completo en check-in:', error);
        console.error(' Error status:', error.status);
        console.error(' Error message:', error.message);
        console.error(' Error body:', error.error);
        this.loading = false;
        const errorMsg = error.error?.message || 'Error al registrar entrada';
        this.showMessage(errorMsg, 'error');
      }
    });
  }

  onCheckOut(): void {
    
    if (this.asistenciaForm.invalid) {
      console.error(' Form is invalid:', this.asistenciaForm.value);
      this.showMessage('Por favor complete el ID de usuario. Intente iniciar sesión nuevamente.', 'error');
      return;
    }

    const userId = this.asistenciaForm.value.idUser;
    
    if (!userId || userId <= 0) {
      console.error(' Invalid user ID:', userId);
      this.showMessage('Error: ID de usuario inválido. Por favor, inicie sesión nuevamente.', 'error');
      return;
    }

    this.loading = true;
    this.message = '';

    const now = new Date();
    // Convertir a hora local de Perú 
    const localDateTime = this.getLocalDateTime(now);
    
    const request: CheckOutRequest = {
      idUser: userId,
      fecha: localDateTime,
      checkOut: localDateTime
    };

    this.asistenciaService.checkOut(request).subscribe({
      next: (response: any) => {
        this.loading = false;
        
        
        if (response.codeStatus && response.codeStatus !== 200 && response.codeStatus !== 201) {
          const warningMsg = response.mensaje || 'No se pudo registrar la salida';
          this.showMessage(warningMsg, 'error');
          console.warn(' Check-out no registrado:', response);
        } else {
          
          this.showMessage('¡Salida registrada exitosamente!', 'success');
          this.asistenciaForm.patchValue({ observacion: '' });          
          
          if (response.checkOut) {
            this.horaSalida = this.formatearHora(response.checkOut);
          }
          
          this.verificarEstadoCheckIn(userId);
        }
      },
      error: (error) => {
        console.error(' Error completo en check-out:', error);
        console.error(' Error status:', error.status);
        console.error(' Error message:', error.message);
        console.error(' Error body:', error.error);
        this.loading = false;
        const errorMsg = error.error?.message || 'Error al registrar salida';
        this.showMessage(errorMsg, 'error');
      }
    });
  }

  private showMessage(msg: string, type: 'success' | 'error'): void {
    this.message = msg;
    this.messageType = type;
    setTimeout(() => {
      this.message = '';
    }, 5000);
  }

  private getLocalDateTime(date: Date): string {
    // Componentes de fecha local
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    const hours = String(date.getHours()).padStart(2, '0');
    const minutes = String(date.getMinutes()).padStart(2, '0');
    const seconds = String(date.getSeconds()).padStart(2, '0');
    const milliseconds = String(date.getMilliseconds()).padStart(3, '0');
    
    // Formato ISO 
    return `${year}-${month}-${day}T${hours}:${minutes}:${seconds}.${milliseconds}`;
  }

  private formatearHora(fechaISO: string): string {
    try {
      // Extraer hora del ISO
      const partes = fechaISO.split('T');
      if (partes.length >= 2) {
        const horaParte = partes[1].split('.')[0];
        return horaParte;
      }
      
      // usar Date si el formato es diferente
      const fecha = new Date(fechaISO);
      const hh = String(fecha.getHours()).padStart(2, '0');
      const mm = String(fecha.getMinutes()).padStart(2, '0');
      const ss = String(fecha.getSeconds()).padStart(2, '0');
      return `${hh}:${mm}:${ss}`;
    } catch (error) {
      console.error('Error al formatear hora:', error);
      return '--:--:--';
    }
  }
}