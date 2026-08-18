import api from './api';
import { Student, StudentCreateDto } from '../types';

export const studentService = {
  getAll: () => api.get<Student[]>('/Students').then(r => r.data),
  getById: (id: number) => api.get<Student>(`/Students/${id}`).then(r => r.data),
  create: (dto: StudentCreateDto) => api.post('/Students', dto).then(r => r.data),
  update: (id: number, dto: Partial<Student>) => api.put(`/Students/${id}`, dto).then(r => r.data),
  delete: (id: number) => api.delete(`/Students/${id}`).then(r => r.data)
};
