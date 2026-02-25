import { Injectable } from '@angular/core';
import {HttpClient, HttpHeaders} from "@angular/common/http";
import {Observable} from "rxjs";
import {PatientResponse} from "../../../../medicore-common-lib-ui/dist/clinic-models";
import {PatientRequest} from "../../../../medicore-common-lib-ui/dist/clinic-models";

@Injectable({
  providedIn: 'root'
})
export class PatientService {
  private apiUrl = 'http://localhost:5000/api/v1/patient';

  constructor(private http: HttpClient) { }


  createPatient(patient: PatientRequest): Observable<PatientResponse> {
    console.log("PATIENT SERVICE");
    console.log(patient);
    return this.http.post<PatientResponse>(`${this.apiUrl}`, patient);
  }

  getAllPatients(): Observable<PatientResponse[]> {
    return this.http.get<PatientResponse[]>(this.apiUrl);
  }

  getPatientById(id: number): Observable<PatientResponse> {
    return this.http.get<PatientResponse>(`${this.apiUrl}/${id}`);
  }

}
