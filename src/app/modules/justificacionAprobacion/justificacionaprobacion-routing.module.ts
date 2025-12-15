import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { JustificacionAprobacionPageComponent } from './pages/justificacion-aprobacion-page/justificacion-aprobacion-page.component';

const routes: Routes = [
  {
    path: '',
    component: JustificacionAprobacionPageComponent
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class JustificacionaprobacionRoutingModule { }
