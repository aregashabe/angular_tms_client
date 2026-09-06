import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';

export interface SignupRequest {
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  role: string;
}

@Injectable({
  providedIn: 'root'
})
export class SignupService {

  private readonly base = `${environment.apiUrl}/auth`;

  private http = inject(HttpClient);

  signup(credentials: SignupRequest) {
    return this.http.post(
      `${this.base}/register`,
      credentials
    );
  }
}

