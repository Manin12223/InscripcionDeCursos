import api from './api';
import { Enrollment, EnrollmentCreateDto, EnrollmentUpdateDto } from '../types';

export const enrollmentService = {
  getAll: () => api.get<Enrollment[]>('/Enrollments').then(r => r.data),
  getById: (id: number) => api.get<Enrollment>(`/Enrollments/${id}`).then(r => r.data),
  create: (dto: EnrollmentCreateDto) => api.post('/Enrollments', dto).then(r => r.data),
  update: (id: number, dto: EnrollmentUpdateDto) => api.put(`/Enrollments/${id}`, dto).then(r => r.data),
  delete: (id: number) => api.delete(`/Enrollments/${id}`).then(r => r.data)
};
