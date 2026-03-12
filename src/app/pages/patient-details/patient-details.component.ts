import {Component} from '@angular/core';
import {ActivatedRoute} from "@angular/router";
import {PatientDetails, PatientResponse} from "../../../../../medicore-common-lib-ui/dist/clinic-models";
import {PatientService} from "../../services/patient.service";

@Component({
  selector: 'app-patient-details',
  templateUrl: './patient-details.component.html',
  styleUrl: './patient-details.component.scss'
})
export class PatientDetailsComponent {

  isLoading: boolean = true;
  patientDetails?: PatientDetails;

  constructor(private patientService: PatientService, private route: ActivatedRoute) {
  }

  ngOnInit() {
    const idParam = this.route.snapshot.paramMap.get('id');

    if (idParam) {
      const patientId = parseInt(idParam);
      this.fetchPatientDetails(patientId);
    }
  }

  fetchPatientDetails(id: number) {
    this.isLoading = true;

    this.patientService.getPatientDetailsById(id).subscribe({
      next: (data: PatientDetails) => {
        this.patientDetails = data;
        this.isLoading = false;
      },
      error: (err) => {
        console.error('Wystąpił błąd podczas komunikacji z API:', err);
        this.isLoading = false;
      }
    });
  }

}
