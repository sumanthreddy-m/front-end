import { Component, OnInit } from '@angular/core';
import { HttpClient, HttpHeaders, HttpClientModule } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

const API_BASE_URL = 'http://localhost:4032/api/passrequests';

@Component({
  selector: 'app-view-visitor-pass-requests',
  templateUrl: './view-visitor-pass-requests.component.html',
  styleUrls: ['./view-visitor-pass-requests.component.css'],
  standalone: true,
  imports: [CommonModule, FormsModule, HttpClientModule]
})
export class ViewVisitorPassRequestsComponent implements OnInit {
  visitorPassRequests: any[] = [];
  selectedRequest: any = null;
  errorMessage: string | null = null;
  isSecurityHead: boolean = true; // Set to true since this component is limited to SECURITY HEAD
  searchBy: 'employeeName' | 'requestId' | 'location' = 'employeeName';
  searchValue: string = '';
  rejectionReason: string = ''; // To store the rejection reason
  showRejectionReasonInput: boolean = false; // To control the display of the rejection reason input

  constructor(private http: HttpClient) {}

  ngOnInit() {}

  loadVisitorPassRequests() {
    const token = localStorage.getItem('token');
    const headers = new HttpHeaders().set('Authorization', `Bearer ${token}`);
    let endpoint = '';

    if (this.searchBy === 'employeeName' && this.searchValue) {
      endpoint = `${API_BASE_URL}/byEmployee/${this.searchValue}`;
    } else if (this.searchBy === 'requestId' && this.searchValue) {
      endpoint = `${API_BASE_URL}/view/${this.searchValue}`;
    } else if (this.searchBy === 'location' && this.searchValue) {
      endpoint = `${API_BASE_URL}/${this.searchValue}`;
    }

    if (!endpoint) {
      this.errorMessage = 'Please enter a valid employee name, request ID, or location.';
      return;
    }

    this.http.get<any[]>(endpoint, { headers })
      .subscribe(response => {
        this.visitorPassRequests = Array.isArray(response) ? response : [response];
        this.selectedRequest = null; // Reset selected request
      }, error => {
        switch (error.status) {
          case 400:
            this.errorMessage = 'Invalid input. Please check the data entered.';
            break;
          case 403:
            this.errorMessage = 'No requests found for the given details.';
            break;
          case 500:
            this.errorMessage = 'Server error. Please try again later.';
            break;
          default:
            this.errorMessage = `Error fetching visitor pass requests: ${error.message}`;
        }
        console.error('Error fetching visitor pass requests:', error);
      });
  }

  viewRequestDetails(request: any) {
    this.selectedRequest = request;
  }

  toggleRejectReasonInput() {
    this.showRejectionReasonInput = !this.showRejectionReasonInput;
  }

  approveRequest(requestId: number) {
    const token = localStorage.getItem('token');
    const headers = new HttpHeaders().set('Authorization', `Bearer ${token}`);
    const updateData = { requestId: requestId, status: 'approved' };
    
    this.http.post<any>(`${API_BASE_URL}/approvereject`, updateData, { headers })
      .subscribe(response => {
        this.loadVisitorPassRequests();
      }, error => {
        switch (error.status) {
          case 400:
            this.errorMessage = 'Invalid request. Please check the data entered.';
            break;
          case 403:
            this.errorMessage = 'Error approving request. Please refresh and try again';
            break;
          case 500:
            this.errorMessage = 'Server error. Please try again later.';
            break;
          default:
            this.errorMessage = `Error approving request: ${error.message}`;
        }
        console.error('Error approving request:', error);
      });
  }

  rejectRequest(requestId: number) {
    const token = localStorage.getItem('token');
    const headers = new HttpHeaders().set('Authorization', `Bearer ${token}`);
    const updateData = { requestId: requestId, status: 'rejected', reason: this.rejectionReason };

    this.http.post<any>(`${API_BASE_URL}/approvereject`, updateData, { headers })
      .subscribe(response => {
        this.loadVisitorPassRequests();
        this.rejectionReason = ''; // Clear the rejection reason after submission
        this.showRejectionReasonInput = false; // Hide the input field after submission
      }, error => {
        switch (error.status) {
          case 400:
            this.errorMessage = 'Invalid request. Rejection reason cannot be empty.';
            break;
          case 403:
            this.errorMessage = 'Please Enter vaild reason';
            break;
          case 500:
            this.errorMessage = 'Server error. Please try again later.';
            break;
          default:
            this.errorMessage = `Error rejecting request: ${error.message}`;
        }
        console.error('Error rejecting request:', error);
      });
  }
}
