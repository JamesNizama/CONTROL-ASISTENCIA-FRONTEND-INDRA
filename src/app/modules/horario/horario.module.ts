import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';

import { HorarioRoutingModule } from './horario-routing.module';
import { HorarioPageComponent } from './pages/horario-page/horario-page.component';


@NgModule({
  declarations: [
    HorarioPageComponent
  ],
  imports: [
    CommonModule,
    ReactiveFormsModule,
    HorarioRoutingModule
  ]
})
export class HorarioModule { }
