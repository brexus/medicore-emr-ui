import {Component} from '@angular/core';
import {FormControl, FormGroup, Validators} from "@angular/forms";
import {PatientService} from "../../services/patient.service";
import {PatientRequest, VisitRequest, VisitResponse} from "clinic-models";
import {VisitService} from "../../services/visit.service";
import {Router} from "@angular/router";

@Component({
  selector: 'app-add-visit',
  templateUrl: './add-visit.component.html',
  styleUrl: './add-visit.component.scss'
})
export class AddVisitComponent {
  public foundPatient?: PatientRequest;
  public isSubmitting: Boolean = false;

  public visitForm: FormGroup = new FormGroup({
    patientId: new FormControl('', Validators.required),
    doctorId: new FormControl(''),
    visitDate: new FormControl('', Validators.required),
    visitTime: new FormControl('', Validators.required),
    reason: new FormControl(''),
    patientPeselSearch: new FormControl(''),
    doctorNameSearch: new FormControl('')
  });

  constructor(
    private patientService: PatientService,
    private visitService: VisitService,
    private route: Router
  ) {
  }

  public onSubmit(): void {
    console.log("Invalid form // onSubmit")
    if (this.visitForm.valid) {
      this.isSubmitting = true;
      console.log(this.visitForm.value)

      const formData = this.visitForm.value;
      const visitData: VisitRequest = {
        patientId: formData.patientId,
        doctorId: formData.doctorId,
        visitDate: `${formData.visitDate}T${formData.visitTime}:00`,
        status: "SCHEDULED",
        reason: formData?.reason
      };

      this.visitService.createVisit(visitData).subscribe({
        next: (res: VisitResponse) => {

          this.visitForm.reset();
          this.route.navigate(['/visit']);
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

}
