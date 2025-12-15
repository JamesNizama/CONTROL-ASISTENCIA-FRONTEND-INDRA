import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { UsuarioPageComponent } from '../usuario/pages/usuario-page/usuario-page.component';
import { HorarioPageComponent } from './pages/horario-page/horario-page.component';

const routes: Routes = [
  {
    path: '',
    component: HorarioPageComponent
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class HorarioRoutingModule { }
