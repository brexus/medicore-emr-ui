import {Injectable} from '@angular/core';
import {HttpClient} from "@angular/common/http";
import {
  MedicalRecordRequest,
  MedicalRecordResponse,
  PageResponse,
  VisitBasicResponse,
  VisitRequest,
  VisitResponse
} from "clinic-models";
import {environment} from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class VisitService {

  private apiUrl = `${environment.apiUrl}/api/v1/visit`;

  constructor(private http: HttpClient) {
  }

  getTodayVisits(page: number, size: number) {
    return this.http.get<PageResponse<VisitBasicResponse>>(`${this.apiUrl}/today?page=${page}&size=${size}`);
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
