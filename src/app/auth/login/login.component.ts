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

  username = '';
  password = '';

  isLoading = signal(false);
  errorMessage = signal('');

  async login(): Promise<void> {
    this.errorMessage.set('');
    this.isLoading.set(true);

    try {
      await this.authService.login({
        username: this.username,
        password: this.password
      });

      await this.router.navigate(['/dashboard']);
    } catch (error) {
      console.error(error);
      this.errorMessage.set('Invalid username or password.');
    } finally {
      this.isLoading.set(false);
    }
  }
}