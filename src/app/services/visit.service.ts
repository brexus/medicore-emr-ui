import {Injectable} from '@angular/core';
import {HttpClient} from "@angular/common/http";
import {
  MedicalRecordRequest,
  MedicalRecordResponse,
  VisitBasicResponse, VisitRequest,
  VisitResponse
} from "../../../../medicore-common-lib-ui/dist/clinic-models";
import {environment} from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class VisitService {

  private apiUrl = `http://localhost:${environment.apiPort}/api/v1/visit`;

  constructor(private http: HttpClient) {
  }

  getTodayVisits() {
    return this.http.get<VisitBasicResponse[]>(`${this.apiUrl}/today`);
  }

  getVisitById(id: number) {
    return this.http.get<VisitResponse>(`${this.apiUrl}/${id}`);
  }

  upsertMedicalNotes(medicalRecord: MedicalRecordRequest) {
    return this.http.put<MedicalRecordResponse>(`${this.apiUrl}/medical-record`, medicalRecord);
  }

  changeVisitStatus(visitId: number, newStatus: string) {
    return this.http.patch(`${this.apiUrl}/${visitId}/status`, null, {
      params: {
        status: newStatus
      }
    });
  }

  createVisit(visitRequest: VisitRequest) {
    return this.http.post<VisitResponse>(`${this.apiUrl}`, visitRequest);
  }


}
