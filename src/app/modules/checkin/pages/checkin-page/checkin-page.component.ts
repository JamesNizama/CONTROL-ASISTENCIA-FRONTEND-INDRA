import { Component, OnInit, OnDestroy } from '@angular/core';
import { CheckinService } from '../../services/checkin.service';
import { AuthService } from '../../../auth/services/auth.service';

@Component({
  selector: 'app-checkin-page',
  templateUrl: './checkin-page.component.html',
  styleUrls: ['./checkin-page.component.css']
})
export class CheckinPageComponent implements OnInit, OnDestroy {
  userName: string = 'Usuario';
  currentDate: Date = new Date();
  currentTime: string = '';
  statusText: string = 'Pendiente';
  statusClass: string = 'pending';
  buttonText: string = 'Registrar Check-in';
  buttonIcon: string = 'fa-sign-in-alt';
  isProcessing: boolean = false;
  lastRecord: any = null;
  
  private timeInterval: any;
  private isCheckedIn: boolean = false;
  private userId: number | null = null;

  constructor(
    private checkinService: CheckinService,
    private authService: AuthService
  ) {}

  ngOnInit(): void {
    this.updateTime();
    this.timeInterval = setInterval(() => {
      this.updateTime();
    }, 1000);
    
    this.loadUserData();
    this.checkTodayStatus();
    this.loadLastRecord();
  }

  ngOnDestroy(): void {
    if (this.timeInterval) {
      clearInterval(this.timeInterval);
    }
  }

  updateTime(): void {
    const now = new Date();
    this.currentDate = now;
    this.currentTime = now.toLocaleTimeString('es-ES', { 
      hour: '2-digit', 
      minute: '2-digit', 
      second: '2-digit' 
    });
  }

  loadUserData(): void {
    const user = this.authService.getCurrentUser();
    if (user) {
      this.userName = user.sub || 'Usuario';
      this.userId = user.userId || user.id || 4;
    } else {
      console.error('No se pudo obtener el usuario del token');
    }
  }

  checkTodayStatus(): void {
    if (!this.userId) return;
    
    this.checkinService.getTodayRecord(this.userId).subscribe({
      next: (record) => {
        if (record) {
          if (record.checkOut) {
            this.isCheckedIn = false;
            this.statusText = 'Completado';
            this.statusClass = 'checked-out';
            this.buttonText = 'Registrar Check-in';
            this.buttonIcon = 'fa-sign-in-alt';
          } else if (record.checkIn) {
            this.isCheckedIn = true;
            this.statusText = 'Registrado';
            this.statusClass = 'checked-in';
            this.buttonText = 'Registrar Check-out';
            this.buttonIcon = 'fa-sign-out-alt';
          }
        }
      },
      error: (error) => {
        console.log('No hay registro de hoy:', error);
        this.statusText = 'Pendiente';
        this.statusClass = 'pending';
      }
    });
  }

  loadLastRecord(): void {
    if (!this.userId) return;
    
    this.checkinService.getLastRecord(this.userId).subscribe({
      next: (record) => {
        if (record) {
          this.lastRecord = {
            date: new Date(record.fecha),
            time: record.checkOut ? new Date(record.checkOut).toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' }) : 
                                    new Date(record.checkIn).toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' }),
            type: record.checkOut ? 'salida' : 'entrada'
          };
        }
      },
      error: (error) => {
        console.log('No hay registros previos:', error);
      }
    });
  }

  handleCheckAction(): void {
   
    if (!this.userId) {
      console.error('Usuario no identificado');
      alert('Error: Usuario no identificado. Por favor inicia sesión nuevamente.');
      return;
    }

    this.isProcessing = true;
    
    if (!this.isCheckedIn) {

      this.checkinService.checkIn(this.userId).subscribe({
        next: (response) => {
          console.log('Check-in exitoso:', response);
          this.isCheckedIn = true;
          this.statusText = 'Registrado';
          this.statusClass = 'checked-in';
          this.buttonText = 'Registrar Check-out';
          this.buttonIcon = 'fa-sign-out-alt';
          this.isProcessing = false;
          this.loadLastRecord();
        },
        error: (error) => {
          console.error('Error en check-in:', error);
          console.error('Detalles del error:', {
            status: error.status,
            statusText: error.statusText,
            message: error.message,
            error: error.error
          });
          this.isProcessing = false;
          alert(`Error al registrar entrada: ${error.error?.mensaje || error.message}`);
        }
      });
    } else {

      this.checkinService.checkOut(this.userId).subscribe({
        next: (response) => {
          console.log('Check-out exitoso:', response);
          this.isCheckedIn = false;
          this.statusText = 'Completado';
          this.statusClass = 'checked-out';
          this.buttonText = 'Registrar Check-in';
          this.buttonIcon = 'fa-sign-in-alt';
          this.isProcessing = false;
          this.loadLastRecord();
        },
        error: (error) => {
          console.error('Error en check-out:', error);
          console.error('Detalles del error:', {
            status: error.status,
            statusText: error.statusText,
            message: error.message,
            error: error.error
          });
          this.isProcessing = false;
          alert(`Error al registrar salida: ${error.error?.mensaje || error.message}`);
        }
      });
    }
  }
}
