import {Component} from '@angular/core';
import {FormControl, FormGroup, Validators} from "@angular/forms";
import {PatientService} from "../../services/patient.service";
import {
  DoctorResponse,
  PatientRequest,
  VisitRequest,
  VisitResponse
} from "../../../../../medicore-common-lib-ui/dist/clinic-models";
import {VisitService} from "../../services/visit.service";
import {Router} from "@angular/router";
import {DoctorService} from "../../services/doctor.service";

@Component({
  selector: 'app-add-visit',
  templateUrl: './add-visit.component.html',
  styleUrl: './add-visit.component.scss'
})
export class AddVisitComponent {

  public foundPatient?: PatientRequest;
  public foundDoctors?: DoctorResponse[];
  public selectedDoctor?: DoctorResponse;

  public isSubmitting: Boolean = false;


  public visitForm: FormGroup = new FormGroup({
    patientId: new FormControl('', Validators.required),
    doctorId: new FormControl('', Validators.required),
    visitDate: new FormControl('', Validators.required),
    visitTime: new FormControl('', Validators.required),
    reason: new FormControl(''),
    patientPeselSearch: new FormControl(''),
    doctorNameSearch: new FormControl('')
  });

  constructor(
    private patientService: PatientService,
    private doctorService: DoctorService,
    private visitService: VisitService,
    private route: Router
  ) {
  }

  public onSubmit(): void {
    if (this.visitForm.valid) {
      this.isSubmitting = true;

      const formData = this.visitForm.value;
      const visitData: VisitRequest = {
        patientId: formData.patientId,
        doctorId: parseInt(formData.doctorId),
        visitDate: `${formData.visitDate}T${formData.visitTime}:00`,
        status: "SCHEDULED",
        reason: formData?.reason
      };

      this.visitService.createVisit(visitData).subscribe({
        next: (res: VisitResponse) => {
          this.visitForm.reset();
          this.route.navigate(['/']);
          this.isSubmitting = false;
        },
        error: (error) => {
          console.error('Error creating visit:', error);
          this.isSubmitting = false;
        }
      });

    } else {
      console.warn('Form is invalid. Please fill in all required fields.');
      this.isSubmitting = false;
    }
  }

  public getPatientByPesel(): void {
    const peselValue = this.visitForm.get('patientPeselSearch')?.value.trim();

    if (!peselValue) {
      console.warn('PESEL value is empty. Please enter a valid PESEL.');
      return;
    }

    this.patientService.getPatientByPesel(peselValue).subscribe({
      next: (patient) => {
        this.foundPatient = patient;
        console.log(patient);
        this.visitForm.patchValue({
          patientId: patient.id,
          patientPeselSearch: ''
        });
      },
      error: (error) => {
        console.error('Error fetching patient by PESEL:', error);
      }
    });
  }

  public searchDoctorsByName(): void {

    const query = this.visitForm.get('doctorNameSearch')?.value.trim();

    if (!query) {
      console.warn('Doctor name is empty. Please enter a valid name.');
      return;
    }

    this.doctorService.searchDoctorsByName(query).subscribe({
      next: (doctors) => {
        console.log(doctors);
        this.foundDoctors = doctors;

        if (doctors.length === 0) {
          console.warn('No doctors found with the given name.');
        }

      },
      error(error) {
        console.error('Error searching doctors by name:', error);
      }

    });
  }

  public selectDoctor(selectedDoctor): void {
    this.visitForm.patchValue({
      doctorId: selectedDoctor.id,
    })

    this.selectedDoctor = selectedDoctor;
  }

  public clearDoctorSelection(): void {
    this.selectedDoctor = undefined;
    this.foundDoctors = undefined;
    this.visitForm.patchValue({
      doctorId: '',
      doctorNameSearch: ''
    });
  }

}
