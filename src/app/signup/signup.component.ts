import { Component } from '@angular/core';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-signup',
  templateUrl: './signup.component.html',
  styleUrls: ['./signup.component.css'],
  standalone: true,
  imports: [CommonModule, FormsModule, HttpClientModule]
})
export class SignupComponent {
  username = '';
  password = '';
  role = 'EMPLOYEE';
  errorMessage = '';

  constructor(private http: HttpClient, private router: Router) {}

  onSignup() {
    const signupData = { username: this.username, password: this.password, roles: this.role };
    this.http.post<any>('http://localhost:4032/v1/signup', signupData)
      .subscribe(
        response => {
          console.log('Signup successful', response);
          this.router.navigate(['/login']);
        }, 
        error => {
          if (error.status === 409) {
            this.errorMessage = 'Username already exists';
          } else {
            this.errorMessage = 'Signup failed. Please try again.';
          }
          console.error('Signup failed', error);
        }
      );
  }
}
