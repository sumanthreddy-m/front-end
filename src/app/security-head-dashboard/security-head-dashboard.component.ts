import { Component, OnInit, Inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-security-head-dashboard',
  templateUrl: './security-head-dashboard.component.html',
  styleUrls: ['./security-head-dashboard.component.css'],
  standalone: true,
  imports:[RouterLink]
})
export class SecurityHeadDashboardComponent implements OnInit {
  username: string | null = '';

  constructor(private router: Router, @Inject(PLATFORM_ID) private platformId: object) {}

  ngOnInit() {
    if (isPlatformBrowser(this.platformId)) {
      this.username = localStorage.getItem('username');
    }
  }

  logout() {
    if (isPlatformBrowser(this.platformId)) {
      localStorage.clear();
    }
    this.router.navigate(['/']);
  }
}
