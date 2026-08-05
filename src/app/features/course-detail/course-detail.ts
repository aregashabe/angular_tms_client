import { Component, input, effect } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-course-detail',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './course-detail.html'
})
export class CourseDetailComponent {

  id = input<string>();

  constructor() {
    effect(() => {
      console.log('Course ID:', this.id());
    });
  }
}