import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { CheckinPageComponent } from './pages/checkin-page/checkin-page.component';

const routes: Routes = [
  {
    path: '',
    component: CheckinPageComponent
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class CheckinRoutingModule { }
