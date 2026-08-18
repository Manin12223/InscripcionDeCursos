export interface Course {
  id: number;
  name: string;
  description: string;
  totalSeats: number;
  availableSeats: number;
}

export interface CourseCreateDto {
  name: string;
  description: string;
  totalSeats: number;
}

export interface Student {
  id: number;
  firstName: string;
  lastName: string;
  identificationNumber: string;
  email: string;
  phone: string;
}

export interface StudentCreateDto {
  firstName: string;
  lastName: string;
  identificationNumber: string;
  email: string;
  phone: string;
}

export interface Enrollment {
  id: number;
  studentId: number;
  studentName: string;
  courseId: number;
  courseName: string;
  enrollmentDate: string;
  status: string;
  amountPaid: number;
}

export interface EnrollmentCreateDto {
  studentId: number;
  courseId: number;
  amountPaid: number;
}

export interface EnrollmentUpdateDto {
  status: string;
  amountPaid: number;
}

export interface DashboardSummary {
  totalCourses: number;
  totalStudents: number;
  totalEnrollments: number;
  pendingEnrollments: number;
  paidEnrollments: number;
  cancelledEnrollments: number;
  totalRevenue: number;
}

export interface EnrollmentByCourse {
  courseName: string;
  totalEnrollments: number;
  totalRevenue: number;
}
