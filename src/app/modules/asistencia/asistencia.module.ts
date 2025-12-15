import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { AsistenciaRoutingModule } from './asistencia-routing.module';
import { share } from 'rxjs';
import { SharedModule } from 'src/app/shared/shared.module';
import { ReactiveFormsModule } from '@angular/forms';
import { AsistenciaPagesComponent } from './pages/asistencia-pages/asistencia-pages.component';


@NgModule({
  declarations: [
    AsistenciaPagesComponent
  ],
  imports: [
    CommonModule,
    AsistenciaRoutingModule,
    SharedModule,
    ReactiveFormsModule
  ]
})
export class AsistenciaModule { }
