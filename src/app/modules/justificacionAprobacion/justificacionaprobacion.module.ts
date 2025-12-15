import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';
import { JustificacionaprobacionRoutingModule } from './justificacionaprobacion-routing.module';
import { JustificacionAprobacionPageComponent } from './pages/justificacion-aprobacion-page/justificacion-aprobacion-page.component';


@NgModule({
  declarations: [
    JustificacionAprobacionPageComponent
  ],
  imports: [
    CommonModule,
    ReactiveFormsModule,
    JustificacionaprobacionRoutingModule
  ]
})
export class JustificacionaprobacionModule { }
