import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HistoryPagesComponent } from './pages/history-pages/history-pages.component';
import { sessionGuard } from 'src/app/core/guards/session.guard';

const routes: Routes = [
  {
    path: '',
    component: HistoryPagesComponent,
    canActivate: [sessionGuard]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class HistoryRoutingModule { }
