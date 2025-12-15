import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { JustificacionResponse, JustificacionSolicitudService } from 'src/app/modules/justificacionSolicitud/services/justificacion-solicitud.service';


@Component({
  selector: 'app-justificacion-aprobacion-page',
  templateUrl: './justificacion-aprobacion-page.component.html',
  styleUrls: ['./justificacion-aprobacion-page.component.css']
})
export class JustificacionAprobacionPageComponent implements OnInit {

  respuestaForm: FormGroup;
  justificaciones: JustificacionResponse[] = [];
  justificacionesPendientes: JustificacionResponse[] = [];
  justificacionSeleccionada: JustificacionResponse | null = null;
  mensaje: string = '';
  mensajeError: string = '';
  cargando: boolean = false;
  enviando: boolean = false;
  mostrarModal: boolean = false;

  estadosRespuesta = [
    { value: 'APROBADO', label: 'Aprobar', class: 'btn-success' },
    { value: 'RECHAZADO', label: 'Rechazar', class: 'btn-danger' }
  ];

  constructor(
    private fb: FormBuilder,
    private justificacionService: JustificacionSolicitudService
  ) {
    this.respuestaForm = this.fb.group({
      idJustificacion: ['', Validators.required],
      estado: ['', Validators.required],
      usuarioAccion: ['', [Validators.required, Validators.email]],
      observacion: ['', [Validators.minLength(5), Validators.maxLength(500)]]
    });
  }

  ngOnInit(): void {
    
    const userEmail = 'admin@gmail.com'; 
    this.respuestaForm.patchValue({ usuarioAccion: userEmail });
    
    this.cargarJustificacionesPendientes();
  }

  cargarJustificacionesPendientes(): void {
    this.cargando = true;
    this.mensajeError = '';

    this.justificacionService.listarJustificaciones().subscribe({
      next: (justificaciones: JustificacionResponse[]) => {
        this.justificaciones = justificaciones;
        this.justificacionesPendientes = justificaciones.filter((j: JustificacionResponse) => j.estado === 'PENDIENTE');
        this.cargando = false;

        if (this.justificacionesPendientes.length === 0) {
          this.mensaje = 'No hay justificaciones pendientes';
        }
      },
      error: (err: any) => {
        this.mensajeError = `Error al cargar justificaciones: ${err.error?.message || err.message}`;
        this.cargando = false;
      }
    });
  }

  seleccionarJustificacion(justificacion: JustificacionResponse): void {
    this.justificacionSeleccionada = justificacion;
    this.mostrarModal = true;
    this.respuestaForm.patchValue({
      idJustificacion: justificacion.idJustificacion,
      observacion: ''
    });
    this.mensaje = '';
    this.mensajeError = '';
  }

  cerrarModal(): void {
    this.mostrarModal = false;
    this.justificacionSeleccionada = null;
    this.respuestaForm.patchValue({
      idJustificacion: '',
      observacion: ''
    });
    this.mensajeError = '';
  }

  responder(estado: string): void {
    if (!this.respuestaForm.get('idJustificacion')?.value) {
      this.mensajeError = 'Por favor seleccione una justificación';
      return;
    }

    this.respuestaForm.patchValue({ estado: estado });

    if (this.respuestaForm.invalid) {
      this.mensajeError = 'Por favor complete todos los campos correctamente';
      return;
    }

    this.enviando = true;
    this.mensajeError = '';
    this.mensaje = '';

    const request = {
      idJustificacion: this.respuestaForm.get('idJustificacion')?.value,
      estado: estado,
      usuarioAccion: this.respuestaForm.get('usuarioAccion')?.value,
      observacion: this.respuestaForm.get('observacion')?.value || undefined
    };

    this.justificacionService.responderJustificacion(request).subscribe({
      next: (response: JustificacionResponse) => {
        const accion = estado === 'APROBADO' ? 'aprobada' : 'rechazada';
        this.mensaje = `✓ Justificación ${accion} exitosamente (ID: ${response.idJustificacion})`;
        this.mensajeError = '';
        this.enviando = false;

        this.cerrarModal();
        
        this.cargarJustificacionesPendientes();
        
        setTimeout(() => {
          this.mensaje = '';
        }, 5000);
      },
      error: (err: any) => {
        this.mensajeError = `✗ Error al responder justificación: ${err.error?.message || err.message}`;
        this.mensaje = '';
        this.enviando = false;
      }
    });
  }

  aprobar(): void {
    this.responder('APROBADO');
  }

  rechazar(): void {
    this.responder('RECHAZADO');
  }

  isFieldInvalid(fieldName: string): boolean {
    const field = this.respuestaForm.get(fieldName);
    return !!(field && field.invalid && (field.dirty || field.touched));
  }

  getErrorMessage(fieldName: string): string {
    const field = this.respuestaForm.get(fieldName);

    if (field?.hasError('required')) {
      return 'Este campo es obligatorio';
    }

    if (field?.hasError('email')) {
      return 'Ingrese un email válido';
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
