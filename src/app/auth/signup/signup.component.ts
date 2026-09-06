
import { Component } from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  Validators,
  ReactiveFormsModule
} from '@angular/forms';

import { Router } from '@angular/router';
import { SignupService } from '../../services/signup.service';

@Component({
  selector: 'app-signup',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './signup.component.html',
  styleUrl: './signup.component.scss'
})
export class SignupComponent {

  credencial: FormGroup;

  constructor(
    private fb: FormBuilder,
    private signupService: SignupService,
    private router: Router
  ) {

    this.credencial = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', Validators.required],
      firstName: ['', Validators.required],
      lastName: ['', Validators.required],
      role: ['', Validators.required]
    });

  }

  signup(): void {

    if (this.credencial.invalid) {
      this.credencial.markAllAsTouched();
      console.log('Form is invalid');
      console.log(this.credencial.value);
      return;
    }

    console.log('Sending:', this.credencial.value);

    this.signupService.signup(this.credencial.value)
      .subscribe({

        next: (response) => {
          console.log('Registration successful:', response);

          // Redirect to login page
          this.router.navigate(['/login']);
        },

        error: (error) => {
          console.error('Registration failed:', error);
        }

      });
  }
}

