import { Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { LoginComponent } from './login/login.component';
import { SignupComponent } from './signup/signup.component';
import { LogoutComponent } from './logout/logout.component';
import { SecurityHeadDashboardComponent } from './security-head-dashboard/security-head-dashboard.component';
import { EmployeeDashboardComponent } from './employee-dashboard/employee-dashboard.component';
import { ViewVisitorPassRequestsComponent } from './view-visitor-pass-requests/view-visitor-pass-requests.component';
import { ViewVisitorPassRequestDetailsComponent } from './view-visitor-pass-request-details/view-visitor-pass-request-details.component';
import { CreateVisitorPassComponent } from './create-visitor-pass/create-visitor-pass.component';
import { AuthGuard } from './auth.guard';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'login', component: LoginComponent },
  { path: 'signup', component: SignupComponent },
  { path: 'logout', component: LogoutComponent, canActivate: [AuthGuard] },
  { path: 'security-head-dashboard', component: SecurityHeadDashboardComponent, canActivate: [AuthGuard], data: { roles: ['SECURITY HEAD'] } },
  { path: 'view-visitor-pass-requests', component: ViewVisitorPassRequestsComponent, canActivate: [AuthGuard], data: { roles: ['SECURITY HEAD'] } },
  { path: 'view-my-pass-requests', component: ViewVisitorPassRequestDetailsComponent, canActivate: [AuthGuard]},
  { path: 'employee-dashboard', component: EmployeeDashboardComponent, canActivate: [AuthGuard], data: { roles: ['EMPLOYEE'] } },
  { path: 'create-visitor-pass', component: CreateVisitorPassComponent, canActivate: [AuthGuard], data: { roles: ['EMPLOYEE'] } }
];
