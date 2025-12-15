import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';

import { HistoryRoutingModule } from './history-routing.module';
import { HistoryPagesComponent } from './pages/history-pages/history-pages.component';
import { SharedModule } from 'src/app/shared/shared.module';


@NgModule({
  declarations: [
    HistoryPagesComponent
  ],
  imports: [
    CommonModule,
    ReactiveFormsModule,
    HistoryRoutingModule,
    SharedModule
  ]
})
export class HistoryModule { }
