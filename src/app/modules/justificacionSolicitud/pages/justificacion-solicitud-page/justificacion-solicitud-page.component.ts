import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { JustificacionSolicitudService } from '../../services/justificacion-solicitud.service';
import { AuthService } from 'src/app/modules/auth/services/auth.service';
import { UserService } from 'src/app/core/services/user.service';



@Component({
  selector: 'app-justificacion-solicitud-page',
  templateUrl: './justificacion-solicitud-page.component.html',
  styleUrls: ['./justificacion-solicitud-page.component.css']
})
export class JustificacionSolicitudPageComponent implements OnInit {

  justificacionForm: FormGroup;
  mensaje: string = '';
  mensajeError: string = '';
  enviando: boolean = false;

  tiposJustificacion = [
    { value: 'MEDICA', label: 'Médica' },
    { value: 'PERSONAL', label: 'Personal' },
    { value: 'LABORAL', label: 'Laboral' },
    { value: 'OTRA', label: 'Otra' }
  ];

  constructor(
    private fb: FormBuilder,
    private justificacionService: JustificacionSolicitudService,
    private authService: AuthService,
    private userService: UserService
  ) {
    this.justificacionForm = this.fb.group({
      idUser: ['', [Validators.required, Validators.min(1)]],
      fechaSolicitud: ['', Validators.required],
      tipo: ['', Validators.required],
      motivo: ['', [Validators.required, Validators.minLength(10), Validators.maxLength(500)]]
    });
  }

  ngOnInit(): void {
    // Cargar usuario
    const user = this.authService.getCurrentUser();
    
    // Obtener información
    this.userService.getCurrentUserInfo().subscribe({
      next: (userInfo) => {  

        this.justificacionForm.patchValue({ idUser: userInfo.id });
      },
      error: (err) => {
        console.error('Error al obtener información del usuario:', err);

        const fallbackId = user?.sub || 'unknown';
        console.warn('Usando ID fallback:', fallbackId);
        this.justificacionForm.patchValue({ idUser: fallbackId });
      }
    });
    
    // fecha por defecto
    const fechaHoy = this.getLocalDate();
    this.justificacionForm.patchValue({ fechaSolicitud: fechaHoy });
  }

  onSubmit(): void {
    if (this.justificacionForm.invalid) {
      this.mensajeError = 'Por favor complete todos los campos correctamente';
      this.mensaje = '';
      return;
    }

    this.enviando = true;
    this.mensajeError = '';
    this.mensaje = '';

    const fechaSeleccionada = this.justificacionForm.get('fechaSolicitud')?.value; // YYYY-MM-DD
    const horaActual = new Date();
    
    const fechaHoraCompleta = this.combinarFechaHora(fechaSeleccionada, horaActual);
    
    const request = {
      idUser: this.justificacionForm.get('idUser')?.value,
      fechaSolicitud: fechaHoraCompleta, 
      tipo: this.justificacionForm.get('tipo')?.value,
      motivo: this.justificacionForm.get('motivo')?.value
    };

    this.justificacionService.solicitarJustificacion(request).subscribe({
      next: (response) => {
        this.mensaje = `✓ Justificación registrada exitosamente (ID: ${response.idJustificacion})`;
        this.mensajeError = '';
        this.enviando = false;
        
        this.justificacionForm.patchValue({ 
          motivo: '',
          tipo: '' 
        });
      },
      error: (err) => {
        this.mensajeError = `✗ Error al registrar justificación: ${err.error?.message || err.message}`;
        this.mensaje = '';
        this.enviando = false;
      }
    });
  }

  // fecha local
  private getLocalDate(): string {
    const now = new Date();
    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, '0');
    const day = String(now.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  }


  private combinarFechaHora(fecha: string, horaActual: Date): string {

    const hours = String(horaActual.getHours()).padStart(2, '0');
    const minutes = String(horaActual.getMinutes()).padStart(2, '0');
    const seconds = String(horaActual.getSeconds()).padStart(2, '0');
    const milliseconds = String(horaActual.getMilliseconds()).padStart(3, '0');
    
    return `${fecha}T${hours}:${minutes}:${seconds}.${milliseconds}`;
  }

  isFieldInvalid(fieldName: string): boolean {
    const field = this.justificacionForm.get(fieldName);
    return !!(field && field.invalid && (field.dirty || field.touched));
  }

  getErrorMessage(fieldName: string): string {
    const field = this.justificacionForm.get(fieldName);
    
    if (field?.hasError('required')) {
      return 'Este campo es obligatorio';
    }
    
    if (field?.hasError('min')) {
      return 'El ID de usuario debe ser mayor a 0';
    }
    
    if (field?.hasError('minlength')) {
      return `Mínimo ${field.errors?.['minlength'].requiredLength} caracteres`;
    }
    
    if (field?.hasError('maxlength')) {
      return `Máximo ${field.errors?.['maxlength'].requiredLength} caracteres`;
    }
    
    return '';
  }

}