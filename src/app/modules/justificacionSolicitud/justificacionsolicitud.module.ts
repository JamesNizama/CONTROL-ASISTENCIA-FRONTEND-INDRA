import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';
import { JustificacionsolicitudRoutingModule } from './justificacionsolicitud-routing.module';
import { SharedModule } from 'src/app/shared/shared.module';
import { JustificacionSolicitudPageComponent } from './pages/justificacion-solicitud-page/justificacion-solicitud-page.component';


@NgModule({
  declarations: [
    JustificacionSolicitudPageComponent
  ],
  imports: [
    CommonModule,
    ReactiveFormsModule,
    JustificacionsolicitudRoutingModule,
    SharedModule
  ]
})
export class JustificacionsolicitudModule { }
