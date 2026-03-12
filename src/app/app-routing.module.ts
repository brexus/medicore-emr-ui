import {NgModule} from '@angular/core';
import {RouterModule, Routes} from '@angular/router';
import {MainLayoutComponent} from "./layouts/main-layout/main-layout.component";
import {OrderComponent} from "./pages/order/order.component";
import {PatientListComponent} from "./pages/patient-list/patient-list.component";
import {DashboardComponent} from "./pages/dashboard/dashboard.component";
import {PatientDetailsComponent} from "./pages/patient-details/patient-details.component";
import {AddPatientComponent} from "./pages/add-patient/add-patient.component";
import {VisitComponent} from "./pages/visit/visit.component";
import {VisitDetailsComponent} from "./pages/visit-details/visit-details.component";
import {AddVisitComponent} from "./pages/add-visit/add-visit.component";

const routes: Routes = [
  {
    path: '',
    component: MainLayoutComponent,
    children: [
      {path: '', component: DashboardComponent},
      {path: 'patient', component: PatientListComponent},
      {path: 'patient/new', component: AddPatientComponent},
      {path: 'patient/:id', component: PatientDetailsComponent},
      {path: 'visit', component: VisitComponent},
      {path: 'visit/new', component: AddVisitComponent},
      {path: 'visit/:id', component: VisitDetailsComponent},
      {path: 'order', component: OrderComponent},
      {path: '', redirectTo: 'dashboard', pathMatch: 'full'},
    ]
  },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule {
}
