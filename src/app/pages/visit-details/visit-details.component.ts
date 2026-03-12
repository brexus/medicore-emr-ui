import {Component, OnInit} from '@angular/core';
import {
  MedicalRecordRequest,
  MedicalRecordResponse,
  VisitResponse,
  VisitStatusEnum
} from "../../../../../medicore-common-lib-ui/dist/clinic-models";
import {ActivatedRoute} from "@angular/router";
import {VisitService} from "../../services/visit.service";
import {FormControl, FormGroup} from "@angular/forms";

@Component({
  selector: 'app-visit-details',
  templateUrl: './visit-details.component.html',
  styleUrl: './visit-details.component.scss'
})
export class VisitDetailsComponent implements OnInit {
  visitId!: number;
  visit?: VisitResponse;

  isLoadingVisitDetails: boolean = false;
  isLoadingStatus: boolean = false;
  isLoadingMedicalRecords: boolean = false;

  statusControl = new FormControl('');

  medicalRecordForm = new FormGroup({
    symptoms: new FormControl(''),
    physicalExamination: new FormControl(''),
    diagnosis: new FormControl(''),
    recommendations: new FormControl('')
  });

  constructor(private route: ActivatedRoute, private visitService: VisitService) {
  }

  ngOnInit(): void {
    this.visitId = Number(this.route.snapshot.paramMap.get('id'));
    this.fetchVisitDetails();
  }

  private fetchVisitDetails(): void {
    this.isLoadingVisitDetails = true;

    this.visitService.getVisitById(this.visitId).subscribe({
      next: (visit) => {
        this.visit = visit;
        this.statusControl.setValue(visit.status);
        console.log('Fetched visit details:', visit);

        if (visit.medicalRecord) {
          this.medicalRecordForm.patchValue(visit.medicalRecord);
        }
        this.isLoadingVisitDetails = false;
      },
      error: (err) => {
        console.error('Error fetching visit details:', err);
        this.isLoadingVisitDetails = false;
      }
    })
  }

  public upsertMedicalRecords(): void {
    if (!this.visit) return;

    this.isLoadingMedicalRecords = true;

    const reqData: MedicalRecordRequest = {
      visitId: this.visitId,
      symptoms: this.medicalRecordForm.value.symptoms || '',
      physicalExamination: this.medicalRecordForm.value.physicalExamination || '',
      diagnosis: this.medicalRecordForm.value.diagnosis || '',
      recommendations: this.medicalRecordForm.value.recommendations || ''
    };

    this.visitService.upsertMedicalNotes(reqData).subscribe({
      next: (upsertedRecord: MedicalRecordResponse) => {
        this.visit.medicalRecord = upsertedRecord;
        console.log('Upserted medical record:', upsertedRecord);
        this.isLoadingMedicalRecords = false;
      },
      error: (err: any) => {
        console.error('Error updating medical notes:', err);
        this.isLoadingMedicalRecords = false;
      }
    });
  }

  public changeVisitStatus(): void {
    const newStatus: VisitStatusEnum = this.statusControl.value as VisitStatusEnum;
    if (!newStatus || !this.visit) return;

    this.isLoadingStatus = true;

    this.visitService.changeVisitStatus(this.visitId, newStatus).subscribe({
      next: (updatedVisit: VisitResponse) => {
        this.visit.status = newStatus;
        this.isLoadingStatus = false;
      },
      error: (err: any) => {
        console.error('Error changing visit status:', err);
        this.isLoadingStatus = false;
      }
    });
  }
}
