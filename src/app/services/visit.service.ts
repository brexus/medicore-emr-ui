import { Injectable } from '@angular/core';
import {HttpClient} from "@angular/common/http";
import {
  MedicalRecordRequest,
  MedicalRecordResponse, VisitBasicResponse,
  VisitResponse, VisitStatusEnum
} from "../../../../medicore-common-lib-ui/dist/clinic-models";

@Injectable({
  providedIn: 'root'
})
export class VisitService {

  constructor(private http: HttpClient) { }

  getTodayVisits() {
    return this.http.get<VisitBasicResponse[]>("http://localhost:5000/api/v1/visit/today");
  }

  getVisitById(id: number) {
    return this.http.get<VisitResponse>(`http://localhost:5000/api/v1/visit/${id}`);
  }

  upsertMedicalNotes(medicalRecord: MedicalRecordRequest) {
    return this.http.put<MedicalRecordResponse>(`http://localhost:5000/api/v1/visit/medical-record`, medicalRecord);
  }

  changeVisitStatus(visitId: number, newStatus: string) {
    return this.http.patch(`http://localhost:5000/api/v1/visit/${visitId}/status`, null, {
      params: {
        status: newStatus
      }
    });

  }

  getVisitBasicById(id: number) {
    return this.http.get<VisitResponse>(`http://localhost:5000/api/v1/visit/basic/${id}`);
  }

  getMedicalRecordByVisitId(visitId: number) {
    return this.http.get<MedicalRecordResponse>(`http://localhost:5000/api/v1/visit/medical-record/${visitId}`);
  }


}
