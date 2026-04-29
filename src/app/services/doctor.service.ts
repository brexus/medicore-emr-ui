import {Injectable} from '@angular/core';
import {environment} from "../../environments/environment";
import {HttpClient} from "@angular/common/http";
import {DoctorResponse} from "clinic-models";

@Injectable({
  providedIn: 'root'
})
export class DoctorService {
  private apiUrl = `${environment.apiUrl}/api/v1/doctor`;

  constructor(private http: HttpClient) {
  }

  public searchDoctorsByName(query: string) {
    return this.http.get<DoctorResponse[]>(`${this.apiUrl}/search?query=${query}`);
  }
}
