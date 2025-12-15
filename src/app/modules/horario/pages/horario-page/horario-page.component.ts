import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { HorarioService, HorarioUsuarioRequest } from '../../services/horario.service';

@Component({
  selector: 'app-horario-page',
  templateUrl: './horario-page.component.html',
  styleUrls: ['./horario-page.component.css']
})
export class HorarioPageComponent implements OnInit {

  horarioForm: FormGroup;
  mensaje = '';
  mensajeError = '';
  loading = false;
  estadosDisponibles = ['ACTIVO', 'INACTIVO', 'PENDIENTE'];

  constructor(
    private fb: FormBuilder,
    private horarioService: HorarioService
  ) {
    this.horarioForm = this.fb.group({
      idUser: ['', [Validators.required, Validators.min(1)]],
      horaEntrada: ['', Validators.required],
      horaSalida: ['', Validators.required],
      fecha: ['', Validators.required],
      toleranciaMin: [15, [Validators.min(0), Validators.max(60)]],
      estado: ['ACTIVO', Validators.required],
      observacion: ['', [Validators.maxLength(500)]]
    });
  }

  ngOnInit(): void {
 
  }

  guardarHorario(): void {
    if (this.horarioForm.invalid) {
      this.mensajeError = 'Por favor complete todos los campos requeridos';
      return;
    }

    this.loading = true;
    this.mensajeError = '';
    this.mensaje = '';

    const horario: HorarioUsuarioRequest = {
      idUser: this.horarioForm.value.idUser,
      horaEntrada: this.formatearFechaHora(this.horarioForm.value.fecha, this.horarioForm.value.horaEntrada),
      horaSalida: this.formatearFechaHora(this.horarioForm.value.fecha, this.horarioForm.value.horaSalida),
      fecha: this.formatearFecha(this.horarioForm.value.fecha),
      toleranciaMin: this.horarioForm.value.toleranciaMin,
      estado: this.horarioForm.value.estado,
      observacion: this.horarioForm.value.observacion || undefined
    };

    this.horarioService.crearHorario(horario).subscribe({
      next: () => {
        this.loading = false;
        this.mensaje = `✓ Horario asignado exitosamente al usuario #${this.horarioForm.value.idUser}`;
        this.mensajeError = '';
            
        this.limpiarFormulario();
        
        setTimeout(() => {
          this.mensaje = '';
        }, 5000);
      },
      error: (error) => {
        this.loading = false;
        this.mensajeError = `✗ Error al asignar horario: ${error.error?.message || 'Error desconocido'}`;
        this.mensaje = '';
        console.error('Error al crear horario:', error);
      }
    });
  }

  limpiarFormulario(): void {
    this.horarioForm.reset({
      toleranciaMin: 15,
      estado: 'ACTIVO'
    });
    this.mensajeError = '';
  }

  isFieldInvalid(fieldName: string): boolean {
    const field = this.horarioForm.get(fieldName);
    return !!(field && field.invalid && (field.dirty || field.touched));
  }

  private formatearFecha(fecha: string): string {
    return fecha + 'T00:00:00';
  }

  private formatearFechaHora(fecha: string, hora: string): string {
    return `${fecha}T${hora}:00`;
  }
}
