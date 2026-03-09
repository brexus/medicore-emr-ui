import {Component} from '@angular/core';
import {FormControl, FormGroup, Validators} from "@angular/forms";

@Component({
  selector: 'app-add-visit',
  templateUrl: './add-visit.component.html',
  styleUrl: './add-visit.component.scss'
})
export class AddVisitComponent {

  visitForm: FormGroup = new FormGroup({
    patientId: new FormControl('', Validators.required),
    doctorId: new FormControl('', Validators.required),
    visitDate: new FormControl('', Validators.required),
    status: new FormControl('', Validators.required),
    reason: new FormControl('')
  });


  onSubmit(): void {

  }


}
