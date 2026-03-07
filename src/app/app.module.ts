import {NgModule} from '@angular/core';
import {BrowserModule} from '@angular/platform-browser';

import {AppRoutingModule} from './app-routing.module';
import {AppComponent} from './app.component';
import {MainLayoutComponent} from './layouts/main-layout/main-layout.component';
import {NavbarComponent} from './components/navbar/navbar.component';
import {FooterComponent} from './components/footer/footer.component';
import {DashboardComponent} from './pages/dashboard/dashboard.component';
import {OrderComponent} from './pages/order/order.component';
import {ClipboardPlus, LayoutDashboard, LucideAngularModule, Pill, Users, Ellipsis, Eye, ArrowLeft, Save, User} from 'lucide-angular';
import {HttpClientModule} from "@angular/common/http";
import { PatientDetailsComponent } from './pages/patient-details/patient-details.component';
import { PatientListComponent } from './pages/patient-list/patient-list.component';
import { AddPatientComponent } from './pages/add-patient/add-patient.component';
import {FormsModule, ReactiveFormsModule} from "@angular/forms";
import { GoBackButtonComponent } from './components/go-back-button/go-back-button.component';
import { VisitComponent } from './pages/visit/visit.component';
import { VisitDetailsComponent } from './pages/visit-details/visit-details.component';

@NgModule({
  declarations: [
    AppComponent,
    MainLayoutComponent,
    NavbarComponent,
    FooterComponent,
    DashboardComponent,
    OrderComponent,
    PatientDetailsComponent,
    PatientListComponent,
    AddPatientComponent,
    GoBackButtonComponent,
    VisitComponent,
    VisitDetailsComponent
  ],
    imports: [
        BrowserModule,
        AppRoutingModule,
        HttpClientModule,
        ReactiveFormsModule,
        LucideAngularModule.pick({LayoutDashboard, Users, ClipboardPlus, Pill, Ellipsis, Eye, ArrowLeft, Save, User}),
        FormsModule,
    ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule {
}
