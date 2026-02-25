import { Injectable } from '@angular/core';
import {HttpClient} from "@angular/common/http";
import {VisitResponse} from "../../../../medicore-common-lib-ui/dist/clinic-models";

@Injectable({
  providedIn: 'root'
})
export class VisitService {


  constructor(private http: HttpClient) { }

  getAllVisitsForToday() {
    return this.http.get<VisitResponse[]>("http://localhost:5000/visit");
  }
}
