import {Component} from '@angular/core';
import {VisitService} from "../../services/visit.service";
import {VisitBasicResponse, VisitResponse} from "../../../../../medicore-common-lib-ui/dist/clinic-models";

@Component({
  selector: 'app-visit',
  templateUrl: './visit.component.html',
  styleUrl: './visit.component.scss'
})
export class VisitComponent {
  visitList: VisitBasicResponse[] = [];
  isLoading: boolean = true;

  constructor(private visitService: VisitService) {
  }

  ngOnInit() {
    this.fetchTodayVisits();
  }

  getStatusClass(status: string): string {

    switch (status) {
      case 'SCHEDULED':
        return 'bg-grey-100 text-grey-800';
      case 'IN_PROGRESS':
        return 'bg-blue-200 text-blue-800';
      case 'COMPLETED':
        return 'bg-green-100 text-green-800 opacity-60';
      case 'CANCELED':
        return 'bg-red-100 text-red-800 opacity-60';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  }

  fetchTodayVisits(): void {
    this.isLoading = true;
    this.visitService.getTodayVisits().subscribe({
      next: (data) => {
        console.log(data);
        this.visitList = data;
        this.isLoading = false;
      },
      error: (err) => {
        console.error('Error:', err);
        this.isLoading = false;
      }
    })
  }


  protected readonly Date = Date;
}
