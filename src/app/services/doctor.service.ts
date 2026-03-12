import {Injectable} from '@angular/core';
import {environment} from "../../environments/environment";
import {HttpClient} from "@angular/common/http";
import {DoctorResponse, PatientResponse} from "../../../../medicore-common-lib-ui/dist/clinic-models";

@Injectable({
  providedIn: 'root'
})
export class DoctorService {
  private apiUrl = `http://localhost:${environment.apiPort}/api/v1/doctor`;

  constructor(private http: HttpClient) {
  }

  public searchDoctorsByName(query: string) {
    return this.http.get<DoctorResponse[]>(`${this.apiUrl}/search?query=${query}`);
  }
}
