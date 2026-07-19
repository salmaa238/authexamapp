
import { Routes } from '@angular/router';
import { LoginComponent } from './core/components/auth/login/login';
import { RegisterComponent } from './core/components/auth/register/register';
import { VerifyEmailComponent } from './core/components/auth/verify-email/verify-email';
import { VerifyOtpComponent } from './core/components/auth/verify-otp/verify-otp';
import { ForgotPasswordComponent } from './core/components/auth/forgot-password/forgot-password';
import { CreatePasswordComponent } from './core/components/auth/create-password/create-password';
import { AuthLayoutComponent } from './layouts/auth-layout/auth-layout';
export const routes: Routes = [  {
    path: '',
    component: AuthLayoutComponent,
    children: [
      { path: '', redirectTo: 'login', pathMatch: 'full' },
      { path: 'login', component: LoginComponent },
      { path: 'register', component: RegisterComponent },
      { path: 'forgot-password', component: ForgotPasswordComponent },
      { path: 'verify-email', component: VerifyEmailComponent },
      { path: 'verify-otp', component: VerifyOtpComponent },
      { path: 'create-password', component: CreatePasswordComponent }
    ]
  }
];
