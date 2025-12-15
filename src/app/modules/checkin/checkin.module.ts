import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { CheckinRoutingModule } from './checkin-routing.module';
import { SharedModule } from 'src/app/shared/shared.module';
import { CheckinPageComponent } from './pages/checkin-page/checkin-page.component';


@NgModule({
  declarations: [
    CheckinPageComponent
  ],
  imports: [
    CommonModule,
    CheckinRoutingModule,
    SharedModule
  ]
})
export class CheckinModule { }
