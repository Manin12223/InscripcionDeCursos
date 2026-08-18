import api from './api';
import { DashboardSummary, EnrollmentByCourse } from '../types';

export const dashboardService = {
  getSummary: () => api.get<DashboardSummary>('/Dashboard/summary').then(r => r.data),
  getEnrollmentsByStatus: () => api.get('/Dashboard/enrollments-by-status').then(r => r.data),
  getEnrollmentsByCourse: () => api.get<EnrollmentByCourse[]>('/Dashboard/enrollments-by-course').then(r => r.data)
};
