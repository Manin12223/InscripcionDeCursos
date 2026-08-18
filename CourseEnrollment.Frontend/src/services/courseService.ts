import api from './api';
import { Course, CourseCreateDto } from '../types';

export const courseService = {
  getAll: () => api.get<Course[]>('/Courses').then(r => r.data),
  getById: (id: number) => api.get<Course>(`/Courses/${id}`).then(r => r.data),
  create: (dto: CourseCreateDto) => api.post('/Courses', dto).then(r => r.data),
  update: (id: number, dto: Partial<Course>) => api.put(`/Courses/${id}`, dto).then(r => r.data),
  delete: (id: number) => api.delete(`/Courses/${id}`).then(r => r.data)
};
