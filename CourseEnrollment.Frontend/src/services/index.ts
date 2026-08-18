import api from './api';
import { Course, CourseCreateDto, Student, StudentCreateDto, Enrollment, EnrollmentCreateDto, EnrollmentUpdateDto, DashboardSummary, EnrollmentByCourse } from '../types';

export const courseService = {
  getAll: () => api.get<Course[]>('/Courses').then(r => r.data),
  getById: (id: number) => api.get<Course>(`/Courses/${id}`).then(r => r.data),
  create: (dto: CourseCreateDto) => api.post('/Courses', dto).then(r => r.data),
  update: (id: number, dto: Partial<Course>) => api.put(`/Courses/${id}`, dto).then(r => r.data),
  delete: (id: number) => api.delete(`/Courses/${id}`).then(r => r.data)
};

export const studentService = {
  getAll: () => api.get<Student[]>('/Students').then(r => r.data),
  getById: (id: number) => api.get<Student>(`/Students/${id}`).then(r => r.data),
  create: (dto: StudentCreateDto) => api.post('/Students', dto).then(r => r.data),
  update: (id: number, dto: Partial<Student>) => api.put(`/Students/${id}`, dto).then(r => r.data),
  delete: (id: number) => api.delete(`/Students/${id}`).then(r => r.data)
};

export const enrollmentService = {
  getAll: () => api.get<Enrollment[]>('/Enrollments').then(r => r.data),
  getById: (id: number) => api.get<Enrollment>(`/Enrollments/${id}`).then(r => r.data),
  create: (dto: EnrollmentCreateDto) => api.post('/Enrollments', dto).then(r => r.data),
  update: (id: number, dto: EnrollmentUpdateDto) => api.put(`/Enrollments/${id}`, dto).then(r => r.data),
  delete: (id: number) => api.delete(`/Enrollments/${id}`).then(r => r.data)
};

export const dashboardService = {
  getSummary: () => api.get<DashboardSummary>('/Dashboard/summary').then(r => r.data),
  getEnrollmentsByStatus: () => api.get('/Dashboard/enrollments-by-status').then(r => r.data),
  getEnrollmentsByCourse: () => api.get<EnrollmentByCourse[]>('/Dashboard/enrollments-by-course').then(r => r.data)
};
