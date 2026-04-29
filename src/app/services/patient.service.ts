import {Injectable} from '@angular/core';
import {HttpClient} from "@angular/common/http";
import {Observable} from "rxjs";
import {PageResponse, PatientDetails, PatientRequest, PatientResponse} from "clinic-models";
import {environment} from "../../environments/environment";

@Injectable({
  providedIn: 'root'
})
export class PatientService {
  private apiUrl = `${environment.apiUrl}/api/v1/patient`;

  constructor(private http: HttpClient) {
  }

  createPatient(patient: PatientRequest): Observable<PatientResponse> {
    return this.http.post<PatientResponse>(`${this.apiUrl}`, patient);
  }

  getAllPatients(page: number, size: number): Observable<PageResponse<PatientResponse>> {
    return this.http.get<PageResponse<PatientResponse>>(`${this.apiUrl}?page=${page}&size=${size}`);
  }

  getPatientById(id: number): Observable<PatientResponse> {
    return this.http.get<PatientResponse>(`${this.apiUrl}/${id}`);
  }

  getPatientByPesel(pesel: string) {
    return this.http.get<PatientResponse>(`${this.apiUrl}/pesel/${pesel}`);
  }

  getPatientDetailsById(id: number): Observable<PatientDetails> {
    return this.http.get<PatientDetails>(`${this.apiUrl}/${id}/details`);
  }

}
