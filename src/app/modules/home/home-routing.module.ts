import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AdminGuard } from 'src/app/core/guards/admin.guard';

const routes: Routes = [

  {
    path: 'asistencia',
    loadChildren: () => 
      import('../asistencia/asistencia.module').then(m => m.AsistenciaModule)    
  },  
  {
    path: 'checkin',
    loadChildren: () => 
      import('../checkin/checkin.module').then(m => m.CheckinModule),
    canActivate: [AdminGuard]
  },
  {
    path: 'checkout',
    loadChildren: () => 
      import('../checkout/checkout.module').then(m => m.CheckoutModule),
    canActivate: [AdminGuard]
  },
  {
    path: 'history',
    loadChildren: () => 
      import('../history/history.module').then(m => m.HistoryModule),
    canActivate: [AdminGuard]
  },
  {
    path: 'dashboard',
    loadChildren: () => 
      import('../dashboard/dashboard.module').then(m => m.DashboardModule),
    canActivate: [AdminGuard]
  },
  {
    path: 'usuario',
    loadChildren: () => 
      import('../usuario/usuario.module').then(m => m.UsuarioModule),
    canActivate: [AdminGuard]
  },
  {
    path: 'justificacionSolicitud',
    loadChildren: () => 
      import('../justificacionSolicitud/justificacionsolicitud.module').then(m => m.JustificacionsolicitudModule)
  },
  {
    path: 'justificacionAprobacion',
    loadChildren: () => 
      import('../justificacionAprobacion/justificacionaprobacion.module').then(m => m.JustificacionaprobacionModule),
    canActivate: [AdminGuard]
  },
  {
    path: 'horario',
    loadChildren: () => 
      import('../horario/horario.module').then(m => m.HorarioModule),
    canActivate: [AdminGuard]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class HomeRoutingModule { }
