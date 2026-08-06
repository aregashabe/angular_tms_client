
import { Component, signal, computed,inject,OnInit} from "@angular/core";
import { CourseCardComponent } from "../../ui/course-card/course-card.component";
import { Course } from "../../models/course.model";
import { rxResource } from "@angular/core/rxjs-interop";
import { CourseService } from "../../services/course.service";
import { EnrollmentStore } from "../../store/enrollment.store";
@Component({
selector: "app-student-dashboard",
standalone: true,
imports: [CourseCardComponent], 
templateUrl: "./student-dashboard.component.html",
styleUrl: "./student-dashboard.component.scss", 
})
export class StudentDashboardComponent implements OnInit {
  store = inject(EnrollmentStore);
  private api = inject(CourseService);
studentName = signal("Liya Kebede");
earnedCredits = signal(45);
graduationStatus = computed(() =>
this.earnedCredits() >= 120 ? "Eligible for Graduation" : "In Progress",
);
ngOnInit() {
    this.store.loadEnrollments();
  }
registerForClass() {
this.earnedCredits.update((c) => c + 3);
}
selectedCourse = signal<Course | null>(null);
coursesResource = rxResource({
stream: () => this.api.getAll(),});
handleEnroll(course: Course) {
this.selectedCourse.set(course);
console.log('Enrollment requested for:', course.title);
}
}