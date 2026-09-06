import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss'
})
export class LoginComponent {

  private authService = inject(AuthService);
  private router = inject(Router);

  email = '';
  password = '';

  isLoading = signal(false);
  errorMessage = signal('');

  async login(): Promise<void> {

    this.errorMessage.set('');
    this.isLoading.set(true);

    try {

      await this.authService.login({
        email: this.email,
        password: this.password
      });

      // Get user information already decoded by AuthService
      const user = this.authService.currentUser();

      console.log('Logged in user:', user);

      if (!user) {
        throw new Error('User information not available');
      }

      // Navigate based on role
      switch (user.role.toLowerCase()) {

        case 'student':
          await this.router.navigate(['/student-dashboard']);
          break;

        case 'admin':
          await this.router.navigate(['/admin']);
          break;

        case 'instructor':
          await this.router.navigate(['/instructor-dashboard']);
          break;

        default:
          console.error('Unknown role:', user.role);
          this.errorMessage.set('User role is not recognized.');
      }

    } catch (error) {

      console.error('Login failed:', error);
      this.errorMessage.set('Invalid username or password.');

    } finally {

      this.isLoading.set(false);
    }
  }
}

