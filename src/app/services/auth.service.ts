import { Injectable, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';
import { environment } from '../../environments/environment';

export interface TmsUser {
  email: string;
  displayName: string;
  role: string;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface AuthResponse {
  accessToken: string;
  refreshToken: string;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private readonly base = `${environment.apiUrl}/auth`;

  private http = inject(HttpClient);

  private accessToken = signal<string | null>(
    localStorage.getItem('accessToken')
  );

  currentUser = signal<TmsUser | null>(null);

  constructor() {
    this.restoreUser();
  }

  getAccessToken(): string | null {
    return this.accessToken();
  }

  /**
   * Restore user from localStorage JWT
   */
  restoreUser(): void {

    const token = localStorage.getItem('accessToken');

    if (!token) {
      console.log('No access token found');
      return;
    }

    this.accessToken.set(token);

    this.setUserFromToken(token);
  }

  /**
   * Decode JWT and create current user
   */
  private setUserFromToken(token: string): void {

    try {

      const parts = token.split('.');

      if (parts.length !== 3) {
        throw new Error('Invalid JWT');
      }

      const payload = JSON.parse(
        atob(parts[1])
      );

      console.log('JWT PAYLOAD:', payload);

      const role =
        payload[
          'http://schemas.microsoft.com/ws/2008/06/identity/claims/role'
        ] ||
        payload.role ||
        'student';

      const email =
        payload.email ||
        payload[
          'http://schemas.xmlsoap.org/ws/2005/05/identity/claims/emailaddress'
        ] ||
        payload.sub ||
        '';

      const displayName =
        payload.name ||
        payload[
          'http://schemas.xmlsoap.org/ws/2005/05/identity/claims/name'
        ] ||
        email ||
        'User';

      this.currentUser.set({
        email: email,
        displayName: displayName,
        role: role.toString().trim().toLowerCase()
      });

      console.log(
        'AUTH USER RESTORED:',
        this.currentUser()
      );

    } catch (error) {

      console.error(
        'Could not decode token:',
        error
      );

      this.logout();
    }
  }

  hasRole(requiredRole: string): boolean {

    const user = this.currentUser();

    if (!user) {
      return false;
    }

    const userRole =
      user.role.trim().toLowerCase();

    const required =
      requiredRole.trim().toLowerCase();

    console.log('USER ROLE:', userRole);
    console.log('REQUIRED ROLE:', required);

    return (
      userRole === required ||
      userRole === 'admin'
    );
  }

  async login(
    credentials: LoginRequest
  ): Promise<AuthResponse> {

    const response =
      await firstValueFrom(
        this.http.post<AuthResponse>(
          `${this.base}/login`,
          credentials
        )
      );

    // Save access token
    this.accessToken.set(
      response.accessToken
    );

    localStorage.setItem(
      'accessToken',
      response.accessToken
    );

    // Save refresh token
    localStorage.setItem(
      'refreshToken',
      response.refreshToken
    );

    // Set current user
    this.setUserFromToken(
      response.accessToken
    );

    console.log(
      'AUTH USER AFTER LOGIN:',
      this.currentUser()
    );

    return response;
  }

  logout(): void {

    this.accessToken.set(null);

    this.currentUser.set(null);

    localStorage.removeItem('accessToken');
    localStorage.removeItem('refreshToken');
  }
}

