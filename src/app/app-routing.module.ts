import {NgModule} from '@angular/core';
import {RouterModule, Routes} from '@angular/router';
import {MainLayoutComponent} from "./layouts/main-layout/main-layout.component";
import {PatientListComponent} from "./pages/patient-list/patient-list.component";
import {DashboardComponent} from "./pages/dashboard/dashboard.component";
import {PatientDetailsComponent} from "./pages/patient-details/patient-details.component";
import {AddPatientComponent} from "./pages/add-patient/add-patient.component";
import {VisitComponent} from "./pages/visit/visit.component";
import {VisitDetailsComponent} from "./pages/visit-details/visit-details.component";
import {AddVisitComponent} from "./pages/add-visit/add-visit.component";
import {AuthGuard} from './guards/auth.guard';
import {ForbiddenComponent} from './pages/forbidden/forbidden.component';

const routes: Routes = [
  {
    path: '',
    component: MainLayoutComponent,
    canActivateChild: [AuthGuard],
    children: [
      {path: '', redirectTo: 'dashboard', pathMatch: 'full'},
      {path: 'dashboard', component: DashboardComponent},
      {path: 'patient', component: PatientListComponent},
      {path: 'patient/new', component: AddPatientComponent, data: {roles: ['DOCTOR', 'ADMIN']}},
      {path: 'patient/:id', component: PatientDetailsComponent},
      {path: 'visit', component: VisitComponent},
      {path: 'visit/new', component: AddVisitComponent, data: {roles: ['DOCTOR', 'ADMIN']}},
      {path: 'visit/:id', component: VisitDetailsComponent},
      {path: '403', component: ForbiddenComponent},
    ]
  },
  {path: '**', redirectTo: ''}
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule {
}
