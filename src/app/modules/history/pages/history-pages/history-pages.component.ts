import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { HistoryService } from '../../services/history.service';
import { Asistencia } from 'src/app/core/models/asistencia.model';
import { Observable, combineLatest, of } from 'rxjs';
import { map, startWith, catchError, shareReplay } from 'rxjs/operators';

@Component({
  selector: 'app-history-pages',
  templateUrl: './history-pages.component.html',
  styleUrls: ['./history-pages.component.css']
})
export class HistoryPagesComponent implements OnInit {

  asistencias$: Observable<Asistencia[]> = of([]);
  asistenciasFiltradas$: Observable<Asistencia[]> = of([]);
  totalRegistros$: Observable<number> = of(0);
  registrosFiltrados$: Observable<number> = of(0);
  filtrosForm: FormGroup;
  loading: boolean = false;
  error: string | null = null;

  constructor(
    private historyService: HistoryService,
    private fb: FormBuilder
  ) {
    this.filtrosForm = this.fb.group({
      idUser: [''],
      fechaInicio: [''],
      fechaFin: ['']
    });
  }

  ngOnInit(): void {
    this.loading = true;
    this.error = null;

    // Cargar asistencias 
    this.asistencias$ = this.historyService.getAllAsistencias().pipe(
      catchError(err => {
        this.error = 'Error al cargar las asistencias. Por favor, intente nuevamente.';
        this.loading = false;
        console.error('Error al cargar asistencias:', err);
        return of([]);
      }),
      shareReplay(1) 
    );

    // filtros
    this.asistenciasFiltradas$ = combineLatest([
      this.asistencias$,
      this.filtrosForm.valueChanges.pipe(
        startWith(this.filtrosForm.value)
      )
    ]).pipe(
      map(([asistencias, filtros]) => {
        this.loading = false;
        return this.aplicarFiltros(asistencias, filtros);
      })
    );

    // sin filtrar
    this.totalRegistros$ = this.asistencias$.pipe(
      map(asistencias => asistencias.length)
    );

    // filtrados
    this.registrosFiltrados$ = this.asistenciasFiltradas$.pipe(
      map(asistencias => asistencias.length)
    );
  }

  private aplicarFiltros(asistencias: Asistencia[], filtros: any): Asistencia[] {
    let resultados = [...asistencias];

    const { idUser, fechaInicio, fechaFin } = filtros;

    // Filtrar por ID de usuario, nombres o apellidos
    if (idUser && idUser.trim() !== '') {
      const searchTerm = idUser.trim().toLowerCase();
      resultados = resultados.filter(a => {
        const matchId = a.idUser?.toString().includes(searchTerm);
        const matchNombres = a.nombres?.toLowerCase().includes(searchTerm);
        const matchApellidos = a.apellidos?.toLowerCase().includes(searchTerm);
        return matchId || matchNombres || matchApellidos;
      });
    }

    // Filtrar por fechas
    if (fechaInicio) {
      resultados = resultados.filter(a => {
        if (!a.fecha) return false;
        const fechaAsistencia = this.extraerFecha(a.fecha);
        return fechaAsistencia >= fechaInicio;
      });
    }

    if (fechaFin) {
      resultados = resultados.filter(a => {
        if (!a.fecha) return false;
        const fechaAsistencia = this.extraerFecha(a.fecha);
        return fechaAsistencia <= fechaFin;
      });
    }

    return resultados;
  }

  private extraerFecha(fechaISO: string): string {
    // Extraer solo la parte de la fecha YYYY-MM-DD
    return fechaISO.split('T')[0];
  }

  limpiarFiltros(): void {
    this.filtrosForm.reset();
  }

  recargarAsistencias(): void {
    this.ngOnInit();
  }

  obtenerPrimerApellido(apellidos: string | undefined): string {
    if (!apellidos) return '';
    const apellidosArray = apellidos.trim().split(' ');
    return apellidosArray[0] || '';
  }

  formatearFecha(fechaISO: string | null): string {
    if (!fechaISO) return '—';
    try {
      const partes = fechaISO.split('T');
      if (partes.length >= 1) {
        const fecha = partes[0]; // YYYY-MM-DD
        const [year, month, day] = fecha.split('-');
        return `${day}/${month}/${year}`;
      }
      return fechaISO;
    } catch {
      return fechaISO;
    }
  }

  formatearHora(fechaISO: string | null): string {
    if (!fechaISO) return '—';
    try {
      const partes = fechaISO.split('T');
      if (partes.length >= 2) {
        const horaParte = partes[1].split('.')[0];
        return horaParte;
      }
      return '—';
    } catch {
      return '—';
    }
  }

  deleteAsistencia(id: number): void {
    if (confirm('¿Está seguro de eliminar esta asistencia?')) {
      this.historyService.deleteAsistencia(id).subscribe({
        next: () => {
          this.recargarAsistencias(); 
        },
        error: (err) => {
          this.error = 'Error al eliminar la asistencia.';
          console.error('Error al eliminar asistencia:', err);
        }
      });
    }
  }

}
