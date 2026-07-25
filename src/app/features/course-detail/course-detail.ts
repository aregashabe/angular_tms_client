import { Component, input, effect, signal } from "@angular/core";
import { RouterLink } from '@angular/router';
import { Course } from "../../models/course.model";

@Component({
  selector: "app-course-detail",
  standalone: true,
  imports: [RouterLink],
  templateUrl: "./course-detail.html",
})
export class CourseDetailComponent {

  id = input.required<string>();

  course = signal<Course>({
    id: 1,
    title: "Advanced Java Services",
    code: "CSE-101",
    maxCapacity: 30,
    enrollmentCount: 12,
  });

  constructor() {
    effect(() => {
      console.log(`Loading course detail for ID: ${this.id()}`);
    });
  }
}