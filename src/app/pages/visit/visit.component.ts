import {Component, OnInit} from '@angular/core';
import {PageResponse, VisitBasicResponse} from 'clinic-models';
import {VisitService} from '../../services/visit.service';

@Component({
  selector: 'app-visit',
  templateUrl: './visit.component.html',
  styleUrl: './visit.component.scss'
})
export class VisitComponent implements OnInit {
  public isLoading: boolean = true;
  public visitList: VisitBasicResponse[] = [];
  public pageNumber: number = 0;
  public totalPages: number = 0;

  private sizeNumber: number = 10;

  constructor(private visitService: VisitService) {
  }

  ngOnInit() {
    this.fetchTodayVisits();
  }

  public getStatusClass(status: string): string {
    switch (status) {
      case 'SCHEDULED':
        return 'bg-gray-100 text-gray-800';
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

  public nextPage(): void {
    if (this.pageNumber < this.totalPages - 1) {
      this.pageNumber++;
      this.fetchTodayVisits();
    }
  }

  public previousPage(): void {
    if (this.pageNumber > 0) {
      this.pageNumber--;
      this.fetchTodayVisits();
    }
  }

  private fetchTodayVisits(): void {
    this.isLoading = true;
    this.visitService.getTodayVisits(this.pageNumber, this.sizeNumber).subscribe({
      next: (data: PageResponse<VisitBasicResponse>) => {
        this.totalPages = data.totalPages ?? 0;
        this.visitList = data.content ?? [];
        this.isLoading = false;
      },
      error: (err) => {
        console.error('Error:', err);
        this.visitList = [];
        this.totalPages = 0;
        this.isLoading = false;
      }
    })
  }

}
