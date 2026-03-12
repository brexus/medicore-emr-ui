import {Component, Input} from '@angular/core';
import {Router} from "@angular/router";
import {Location} from '@angular/common';

@Component({
  selector: 'app-go-back-button',
  templateUrl: './go-back-button.component.html',
  styleUrl: './go-back-button.component.scss'
})
export class GoBackButtonComponent {
  @Input() customLink: string = '';
  @Input() label: string = 'Back';
  @Input() customClasses: string = '';

  constructor(private location: Location, private router: Router) {
  }

  public navigateBack(): void {
    if (this.customLink) {
      this.router.navigate([this.customLink]);
    } else {
      this.location.back();
    }
  }

}
