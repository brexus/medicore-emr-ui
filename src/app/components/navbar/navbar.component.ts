import {Component, OnInit} from '@angular/core';
import {AuthService} from '../../services/auth.service';

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.scss'
})
export class NavbarComponent implements OnInit {
  public userInfo: object;

  constructor(private authService: AuthService) {
  }

  ngOnInit(): void {
     this.userInfo = this.getUserInfo();
  }

  public logout(): void {
    this.authService.logout();
  }

  private getUserInfo() {
    return this.authService.getUserInfo();
  }

}
