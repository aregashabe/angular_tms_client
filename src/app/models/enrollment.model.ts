export interface Enrollment {
id: number;
studentId: number;
// studentName: string;
courseCode: string;
courseTitle: string;
courseId: number;
// courseName: string;
status: 'Pending' | 'Approved' | 'Rejected';
enrolledAt: string;
}