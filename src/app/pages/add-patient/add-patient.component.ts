import {Component, OnInit} from '@angular/core';
import {PatientService} from "../../services/patient.service";
import {Router} from "@angular/router";
import {FormBuilder, FormGroup, Validators} from "@angular/forms";

@Component({
  selector: 'app-add-patient',
  templateUrl: './add-patient.component.html',
  styleUrl: './add-patient.component.scss'
})
export class AddPatientComponent implements OnInit {
  public patientForm!: FormGroup;
  public isSubmitting: boolean = false;

  constructor(
    private fb: FormBuilder,
    private patientService: PatientService,
    private router: Router
  ) {
  }

  ngOnInit(): void {
    this.initForm();
  }

  public onSubmit() {
    if (this.patientForm.invalid) {
      this.patientForm.markAllAsTouched();
      return;
    }

    this.isSubmitting = true;
    const formData = this.patientForm.value;

    this.patientService.createPatient(formData).subscribe({
        next: () => {
          this.isSubmitting = false;
          this.router.navigate(['/patient']);
        },
        error: (err) => {
          console.error('Error creating patient:', err);
        }
      }
    );
  }

  private initForm(): void {
    this.patientForm = this.fb.group({
      firstName: ['', Validators.required],
      lastName: ['', Validators.required],
      pesel: ['', [Validators.required, Validators.minLength(11), Validators.maxLength(11)]],
      dateOfBirth: [''],
      phoneNumber: [''],
      email: ['', Validators.email],
      gender: ['MALE', Validators.required],

      address: this.fb.group({
        street: [''],
        buildingNumber: ['', Validators.required],
        apartmentNumber: [''],
        city: ['', Validators.required],
        zipCode: ['', Validators.required],
        country: ['Polska', Validators.required]
      })
    });
  }

}
