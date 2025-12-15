import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AsistenciaPagesComponent } from './pages/asistencia-pages/asistencia-pages.component';

const routes: Routes = [{
  path: '',
  component: AsistenciaPagesComponent
}];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class AsistenciaRoutingModule { }
