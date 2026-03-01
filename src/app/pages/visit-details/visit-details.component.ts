import {Component, OnInit} from '@angular/core';
import {
  MedicalRecordRequest,
  MedicalRecordResponse,
  VisitResponse
} from "../../../../../medicore-common-lib-ui/dist/clinic-models";
import {ActivatedRoute} from "@angular/router";
import {VisitService} from "../../services/visit.service";

@Component({
  selector: 'app-visit-details',
  templateUrl: './visit-details.component.html',
  styleUrl: './visit-details.component.scss'
})
export class VisitDetailsComponent implements OnInit {
  visitId!: number;
  visit?: VisitResponse;

  medicalRecord: MedicalRecordRequest = {
    visitId: 0,
    symptoms: '',
    physicalExamination: '',
    diagnosis: '',
    recommendations: ''
  };

  constructor(private route: ActivatedRoute, private visitService: VisitService) {
  }

  ngOnInit(): void {
    this.visitId = Number(this.route.snapshot.paramMap.get('id'));
    this.medicalRecord.visitId = this.visitId;
    this.fetchVisitDetails();
  }

  private fetchVisitDetails(): void {
    this.visitService.getVisitById(this.visitId).subscribe({
      next: (visit) => {
        this.visit = visit;
        // this.fetchMedicalRecord();

        if (visit.medicalRecord) {
          this.medicalRecord = {
            visitId: this.visitId,
            symptoms: visit.medicalRecord.symptoms || '',
            physicalExamination: visit.medicalRecord.physicalExamination || '',
            diagnosis: visit.medicalRecord.diagnosis || '',
            recommendations: visit.medicalRecord.recommendations || ''
          };
        }

      },
      error: (err) => {
        console.error('Error fetching visit details:', err);
      }
    })
  }

  fetchMedicalRecord(): void {
    if (!this.visit) return;

    this.visitService.getMedicalRecordByVisitId(this.visitId).subscribe({
      next: (record) => {
        this.medicalRecord = record;
      },
      error: (err) => {
        console.error('Error fetching medical record:', err);
      }
    })
  }

  public upsertMedicalRecords(): void {
    if (!this.visit) return;
    console.log('Upserting medical notes with data:', this.medicalRecord);
    this.visitService.upsertMedicalNotes(this.medicalRecord).subscribe({
      next: (upsertedRecord: MedicalRecordResponse) => {
        this.medicalRecord = {
          visitId: this.visitId,
          symptoms: upsertedRecord.symptoms,
          physicalExamination: upsertedRecord.physicalExamination,
          diagnosis: upsertedRecord.diagnosis,
          recommendations: upsertedRecord.recommendations
        }
        alert('Medical notes updated successfully!');
      },
      error: (err: any) => {
        console.error('Error updating medical notes:', err);
        alert('Failed to update medical notes. Please try again.');
      }
    });
  }

}
