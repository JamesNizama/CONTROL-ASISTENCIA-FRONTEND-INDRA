import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { JustificacionAprobacionPageComponent } from '../justificacionAprobacion/pages/justificacion-aprobacion-page/justificacion-aprobacion-page.component';
import { JustificacionSolicitudPageComponent } from './pages/justificacion-solicitud-page/justificacion-solicitud-page.component';

const routes: Routes = [
  {
    path: '',
    component: JustificacionSolicitudPageComponent
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class JustificacionsolicitudRoutingModule { }
