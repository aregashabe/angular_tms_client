import { Routes } from '@angular/router';
import { AdminCourseListComponent } from './features/admin-course-list/admin-course-list.component';
import { roleGuard } from './guards/role.guard';

export const routes: Routes = [
 
 
{

path: 'instructor-dashboard',
loadComponent: () =>
import('./features/instructor-dashboard/instructor-dashboard.component')
.then(m => m.InstructorDashboardComponent)
},
{ path: "", redirectTo: "login", pathMatch: "full" },
{
path: 'courses/:id',
loadComponent: () => import('./features/course-detail/course-detail.component').then(m => m.CourseDetailComponent)
},
{
path: 'enroll',
loadComponent: () => import('./features/enrollment-form/enrollment-form.component')
.then(m => m.EnrollmentFormComponent)
},
{
path: 'enrollments',
loadComponent: () => import('./features/enrollment-list/enrollment-list.component')
.then(m => m.EnrollmentListComponent)
},{
path: 'login',
loadComponent: () => import('./auth/login/login.component').then(m => m.LoginComponent)
},
{
path: 'grade-submission',
loadComponent: () =>
import('./features/grade-submission/grade-submission.component')
.then(m => m.GradeSubmissionComponent)
},
{
    path:'signup',
    loadComponent: () => import('./auth/signup/signup.component').then(m => m.SignupComponent)
},
{
    path:'student-dashboard',
loadComponent:()=>import('./features/student-dashboard/student-dashboard.component').then(m=>m.StudentDashboardComponent)    
},
{
    path:'admin',
    loadComponent:()=>import('./features/admin-course-list/admin-course-list.component').then(m=>m.AdminCourseListComponent)
},

{
  path: 'admin/courses',
  component: AdminCourseListComponent,
  canActivate: [roleGuard('admin')]
},
{
  path: 'unauthorized',
  loadComponent: () =>
    import('./unauthorized/unauthorized')
      .then(m => m.Unauthorized)
},

];