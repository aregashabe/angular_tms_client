import { Injectable, inject } from "@angular/core";
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Enrollment } from '../models/enrollment.model';

@Injectable({
  providedIn: "root",
})
export class EnrollmentService {

  private http = inject(HttpClient);

  private baseUrl = 'http://localhost:5000/api/courses';


  // POST: api/courses/{courseId}/enrollments
  create(
    courseId: number,
    studentId: number
  ): Observable<Enrollment> {

    return this.http.post<Enrollment>(
      `${this.baseUrl}/${courseId}/enrollments`,
      {
        studentId: studentId
      }
    );
  }


  // GET: api/courses/{courseId}/enrollments
  getAll(): Observable<Enrollment[]> {

    return this.http.get<Enrollment[]>(
    `${this.baseUrl}/enrollments`
    );
  }


  // POST: api/courses/{courseId}/enrollments/{id}/approve
  approve(
    courseId: number,
    id: number
  ): Observable<void> {

    return this.http.post<void>(
      `${this.baseUrl}/${courseId}/enrollments/${id}/approve`,
      {}
    );
  }

}