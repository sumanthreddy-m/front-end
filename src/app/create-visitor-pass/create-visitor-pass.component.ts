import { Component, OnInit } from '@angular/core';
import { HttpClient, HttpHeaders, HttpClientModule } from '@angular/common/http';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

const API_BASE_URL = 'http://localhost:4032/api/passrequests';

@Component({
  selector: 'app-create-visitor-pass',
  templateUrl: './create-visitor-pass.component.html',
  styleUrls: ['./create-visitor-pass.component.css'],
  standalone: true,
  imports: [CommonModule, FormsModule, HttpClientModule]
})
export class CreateVisitorPassComponent implements OnInit {
  visitorTypes: any[] = [];
  newRequest = {
    raisedByEmployee: '',
    visitorTypeId: 0,
    purposeOfVisit: '',
    visitDate: '',
    location: '',
    visitorName: '',
    visitorAge: 0,
    comingFrom: '',
    IDProofNumbers: [],
    IDProofTypes: [],
    idProofs: []
  };
  errorMessage: string | null = null;
  validationError: string | null = null;

  constructor(private http: HttpClient, private router: Router) {}

  ngOnInit() {
    const token = localStorage.getItem('token');
    const headers = new HttpHeaders().set('Authorization', `Bearer ${token}`);

    this.http.get<any[]>(`${API_BASE_URL}/visitortypes`, { headers }).subscribe(
      response => {
        this.visitorTypes = response;
      },
      error => {
        this.errorMessage = `Error fetching visitor types: ${error.message}`;
        console.error('Error fetching visitor types:', error);
      }
    );

    const username = localStorage.getItem('username');
    if (username) {
      this.newRequest.raisedByEmployee = username;
    }
  }

  onFileSelected(event: any) {
    this.newRequest.idProofs = event.target.files;
  }

  validateRequestDate(): boolean {
    const visitDate = new Date(this.newRequest.visitDate);
    const today = new Date();

    const oneWeekInAdvance = new Date();
    oneWeekInAdvance.setDate(today.getDate() + 7);

    const isWeekend = visitDate.getDay() === 6 || visitDate.getDay() === 0;

    if (this.newRequest.visitorTypeId !== 5) {
      if (visitDate < oneWeekInAdvance) {
        this.validationError = 'Visit date must be at least 1 week in advance.';
        return false;
      }
      if (!isWeekend) {
        this.validationError = 'Visit date must be on a weekend.';
        return false;
      }
    }
    this.validationError = null;
    return true;
  }

  createVisitorPass() {
    if (!this.validateRequestDate()) {
      return;
    }

    const formData = new FormData();
    formData.append('raisedByEmployee', this.newRequest.raisedByEmployee);
    formData.append('visitorTypeId', this.newRequest.visitorTypeId.toString());
    formData.append('purposeOfVisit', this.newRequest.purposeOfVisit);
    formData.append('visitDate', new Date(this.newRequest.visitDate).toISOString());
    formData.append('location', this.newRequest.location);
    formData.append('visitorName', this.newRequest.visitorName);
    formData.append('visitorAge', this.newRequest.visitorAge.toString());
    formData.append('comingFrom', this.newRequest.comingFrom);

    for (let i = 0; i < this.newRequest.idProofs.length; i++) {
      formData.append('idProofs', this.newRequest.idProofs[i]);
      formData.append('IDProofNo', this.newRequest.IDProofNumbers[i]);
      formData.append('IDProofType', this.newRequest.IDProofTypes[i]);
    }

    const token = localStorage.getItem('token');
    const headers = new HttpHeaders().set('Authorization', `Bearer ${token}`);

    this.http.post(`${API_BASE_URL}/new`, formData, { headers }).subscribe({
      next: () => {
        alert('Visitor pass request created successfully!');
        this.router.navigate(['/employee-dashboard']);
      },
      error: (error) => {
        this.errorMessage = `Error creating request: ${error.message}`;
        console.log('Error creating request:', error);
      }
    });
  }
}
