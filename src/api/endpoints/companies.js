import api from '../client.js';

export const getCompany      = (id) => api.get(`/companies/${id}`).then((r) => r.data.company);
export const createCompany   = (body) => api.post('/companies', body).then((r) => r.data.company);
export const updateCompany   = (id, body) =>
  api.patch(`/companies/${id}`, body).then((r) => r.data.company);
export const addRecruiter    = (id, userId) =>
  api.post(`/companies/${id}/recruiters`, { userId }).then((r) => r.data.company);
