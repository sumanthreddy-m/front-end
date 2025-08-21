import { Component, OnInit, Inject, PLATFORM_ID } from '@angular/core';
import { HttpClient, HttpHeaders, HttpClientModule } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { isPlatformBrowser } from '@angular/common';

const API_BASE_URL = 'http://localhost:4032/api/passrequests';

@Component({
  selector: 'app-view-visitor-pass-request-details',
  templateUrl: './view-visitor-pass-request-details.component.html',
  styleUrls: ['./view-visitor-pass-request-details.component.css'],
  standalone: true,
  imports: [CommonModule, FormsModule, HttpClientModule]
})
export class ViewVisitorPassRequestDetailsComponent implements OnInit {
  visitorPassRequests: any[] = [];
  errorMessage: string | null = null;
  username: string | null = '';

  constructor(private http: HttpClient, @Inject(PLATFORM_ID) private platformId: object) {}

  ngOnInit() {
    if (isPlatformBrowser(this.platformId)) {
      this.username = localStorage.getItem('username');
      if (this.username) {
        this.loadVisitorPassRequests(this.username);
      } else {
        this.errorMessage = 'User not logged in.';
      }
    }
  }

  loadVisitorPassRequests(username: string) {
    const token = localStorage.getItem('token');
    const headers = new HttpHeaders().set('Authorization', `Bearer ${token}`);
    
    this.http.get<any[]>(`${API_BASE_URL}/byEmployee/${username}`, { headers })
      .subscribe(response => {
        this.visitorPassRequests = response;
      }, error => {
        this.errorMessage = 'Error fetching visitor pass requests.';
        console.error('Error fetching visitor pass requests:', error);
        if (error.error) {
          console.log("Backend error:", error.error); // Log backend error message
        }
      });
  }
}
