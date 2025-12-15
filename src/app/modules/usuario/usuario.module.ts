import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';
import { UsuarioRoutingModule } from './usuario-routing.module';
import { SharedModule } from 'src/app/shared/shared.module';
import { UsuarioPageComponent } from './pages/usuario-page/usuario-page.component';


@NgModule({
  declarations: [
    UsuarioPageComponent
  ],
  imports: [
    CommonModule,
    ReactiveFormsModule,
    UsuarioRoutingModule,
    SharedModule
    
  ]
})
export class UsuarioModule { }
