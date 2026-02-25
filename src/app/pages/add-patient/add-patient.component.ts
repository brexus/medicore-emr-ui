import {Component} from '@angular/core';
import {PatientService} from "../../services/patient.service";
import {PatientResponse} from "../../../../../medicore-common-lib-ui/dist/clinic-models";
import {FormBuilder, FormGroup, Validators} from "@angular/forms";
import {Router} from "@angular/router";

@Component({
  selector: 'app-add-patient',
  templateUrl: './add-patient.component.html',
  styleUrl: './add-patient.component.scss'
})
export class AddPatientComponent {
  patientForm!: FormGroup;
  isSubmitting: boolean = false;

  constructor(
    private fb: FormBuilder, // Narzędzie do budowania formularzy
    private patientService: PatientService,
    private router: Router   // Do przekierowania po sukcesie
  ) {
  }

  ngOnInit(): void {
    this.initForm();
  }

  initForm(): void {
    this.patientForm = this.fb.group({
      firstName: ['', Validators.required],
      lastName: ['', Validators.required],
      pesel: ['', [Validators.required, Validators.minLength(11), Validators.maxLength(11)]],
      dateOfBirth: [''],
      email: [''],
      phoneNumber: [''],
      gender: ['MALE', Validators.required], // Domyślna wartość

      address: this.fb.group({
        street: [''],
        buildingNumber: ['', Validators.required], // Zgodnie z bazą danych to pole jest wymagane
        apartmentNumber: [''],
        city: ['', Validators.required],
        zipCode: ['', Validators.required],
        country: ['Polska', Validators.required] // Domyślna wartość
      })
    });
  }

  onSubmit() {
    if (this.patientForm.invalid) {
      this.patientForm.markAllAsTouched();
      return;
    }

    this.isSubmitting = true;
    const formData = this.patientForm.value;

    this.patientService.createPatient(formData).subscribe({
        next: (response: PatientResponse) => {
          this.isSubmitting = false;
        },
        error: (err) => {
          console.error('Error creating patient:', err);
        }
      }
    );
  }

}
