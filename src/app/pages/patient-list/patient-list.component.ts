import { Component } from '@angular/core';
import {PatientResponse} from "../../../../../medicore-common-lib-ui/dist/clinic-models";
import {PatientService} from "../../services/patient.service";

@Component({
  selector: 'app-patient-list',
  templateUrl: './patient-list.component.html',
  styleUrl: './patient-list.component.scss'
})
export class PatientListComponent {
  patientsList: PatientResponse[] = [];

  constructor(private patientService: PatientService) {
  }

  isLoading: boolean = true;

  ngOnInit() {
    this.fetchPatients();
  }

  fetchPatients(): void {
    this.isLoading = true;

    this.patientService.getAllPatients().subscribe({
      next: (data: PatientResponse[]) => {
        console.log(data);
        this.patientsList = data;
        this.isLoading = false;
      },
      error: (err) => {
        console.error('Wystąpił błąd podczas komunikacji z API:', err);
        this.isLoading = false;
      }
    });
  }
}
