import api from '../client.js';

// One function per report endpoint — caller decides which to use based on role.
export const seekerReport   = () => api.get('/reports/seeker').then((r) => r.data.data);
export const employerReport = () => api.get('/reports/employer').then((r) => r.data.data);
export const adminReport    = () => api.get('/reports/admin').then((r) => r.data.data);
