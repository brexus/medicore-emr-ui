import {Component, Input} from '@angular/core';
import {Router} from "@angular/router";

@Component({
  selector: 'app-go-back-button',
  templateUrl: './go-back-button.component.html',
  styleUrl: './go-back-button.component.scss'
})
export class GoBackButtonComponent {
  @Input() customLink: string = '/';
  @Input() label: string = 'Back';
  @Input() customClasses: string = '';

}
