import {Component, OnInit} from '@angular/core';
import {PageResponse, PatientResponse} from "clinic-models";
import {PatientService} from "../../services/patient.service";

@Component({
  selector: 'app-patient-list',
  templateUrl: './patient-list.component.html',
  styleUrl: './patient-list.component.scss'
})
export class PatientListComponent implements OnInit {
  public isLoading: boolean = true;
  public patientsList: PatientResponse[] = [];
  public pageNumber: number = 0;
  public totalPages: number = 0;

  private sizeNumber: number = 5;

  constructor(private patientService: PatientService) {
  }

  ngOnInit() {
    this.fetchPatients();
  }

  public nextPage(): void {
    if (this.pageNumber < this.totalPages - 1) {
      this.pageNumber++;
      this.fetchPatients();
    }
  }

  public previousPage(): void {
    if (this.pageNumber > 0) {
      this.pageNumber--;
      this.fetchPatients();
    }
  }

  private fetchPatients(): void {
    this.isLoading = true;

    this.patientService.getAllPatients(this.pageNumber, this.sizeNumber).subscribe({
      next: (data: PageResponse<PatientResponse>) => {
        this.totalPages = data.totalPages ?? 0;
        this.patientsList = data.content ?? [];
        this.isLoading = false;
      },
      error: (err) => {
        console.error('Error during fetching patients:', err);
        this.isLoading = false;
      }
    });
  }

}
