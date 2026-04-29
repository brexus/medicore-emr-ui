import {APP_INITIALIZER, NgModule} from '@angular/core';
import {BrowserModule} from '@angular/platform-browser';

import {AppRoutingModule} from './app-routing.module';
import {AppComponent} from './app.component';
import {MainLayoutComponent} from './layouts/main-layout/main-layout.component';
import {NavbarComponent} from './components/navbar/navbar.component';
import {FooterComponent} from './components/footer/footer.component';
import {DashboardComponent} from './pages/dashboard/dashboard.component';
import {
  ClipboardPlus, Clipboard, LayoutDashboard, LucideAngularModule, Pill, Users, Ellipsis, Eye, ArrowLeft, Save, User, Info,
  UserRoundPlus, CalendarPlus, Calendar, Search, ArrowRight, ChevronLeft, ChevronRight, ChevronDown, RefreshCw, Clock
} from 'lucide-angular';
import {HTTP_INTERCEPTORS, HttpClientModule} from "@angular/common/http";
import {PatientDetailsComponent} from './pages/patient-details/patient-details.component';
import {PatientListComponent} from './pages/patient-list/patient-list.component';
import {AddPatientComponent} from './pages/add-patient/add-patient.component';
import {FormsModule, ReactiveFormsModule} from "@angular/forms";
import {GoBackButtonComponent} from './components/go-back-button/go-back-button.component';
import {VisitComponent} from './pages/visit/visit.component';
import {VisitDetailsComponent} from './pages/visit-details/visit-details.component';
import {AddVisitComponent} from './pages/add-visit/add-visit.component';
import { HeaderComponent } from './components/header/header.component';
import { FetchingDataComponent } from './components/fetching-data/fetching-data.component';
import {AuthService} from './services/auth.service';
import {AuthInterceptor} from './interceptors/auth.interceptor';
import {ForbiddenComponent} from './pages/forbidden/forbidden.component';

export function authInitializerFactory(authService: AuthService): () => Promise<boolean> {
  return () => authService.init();
}

@NgModule({
  declarations: [
    AppComponent,
    MainLayoutComponent,
    NavbarComponent,
    FooterComponent,
    DashboardComponent,
    PatientDetailsComponent,
    PatientListComponent,
    AddPatientComponent,
    GoBackButtonComponent,
    VisitComponent,
    VisitDetailsComponent,
    AddVisitComponent,
    HeaderComponent,
    FetchingDataComponent,
    ForbiddenComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    HttpClientModule,
    ReactiveFormsModule,
    LucideAngularModule.pick({
      LayoutDashboard,
      Users,
      Calendar,
      Clipboard,
      ClipboardPlus,
      Pill,
      Ellipsis,
      Eye,
      ArrowLeft,
      Save,
      User,
      Info,
      UserRoundPlus,
      CalendarPlus,
      Search,
      ArrowRight,
      ChevronLeft,
      ChevronRight,
      ChevronDown,
      RefreshCw,
      Clock
    }),
    FormsModule,
  ],
  providers: [
    {
      provide: APP_INITIALIZER,
      useFactory: authInitializerFactory,
      deps: [AuthService],
      multi: true
    },
    {
      provide: HTTP_INTERCEPTORS,
      useClass: AuthInterceptor,
      multi: true
    }
  ],
  bootstrap: [AppComponent]
})
export class AppModule {
}
