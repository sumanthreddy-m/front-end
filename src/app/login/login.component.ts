import { Component } from '@angular/core';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css'],
  standalone: true,
  imports: [CommonModule, FormsModule, HttpClientModule]
})
export class LoginComponent {
  username = '';
  password = '';
  errorMessage = ''; 

  constructor(private http: HttpClient, private router: Router) {}

  onLogin() {
    if (!this.username || !this.password) {
      this.errorMessage = 'Username or password cannot be empty.';
      return;
    }

    const loginData = { username: this.username, password: this.password };
    this.http.post<any>('http://localhost:4032/v1/login', loginData)
      .subscribe(response => {
        localStorage.setItem('token', response.token);
        localStorage.setItem('username', response.username);
        localStorage.setItem('role', response['authorities'][0]['authority']);
        if (response['authorities'][0]['authority'] === 'SECURITY HEAD') {
          this.router.navigate(['/security-head-dashboard']);
        } else {
          this.router.navigate(['/employee-dashboard']);
        }
      }, error => {
        console.error('Login failed', error);

        if (error.status === 401) {
          this.errorMessage = 'Incorrect username or password. Please try again.';
        } else if (error.status === 0) {
          this.errorMessage = 'Server is not running. Please try again later.';
        } else {
          this.errorMessage = 'An error occurred. Please try again.';
        }
      });
  }
}
