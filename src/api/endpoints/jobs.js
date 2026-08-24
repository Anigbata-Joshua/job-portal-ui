import api from '../client.js';

export const searchJobs  = (params) =>
  api.get('/jobs', { params }).then((r) => r.data.jobs);
export const getJob      = (id) =>
  api.get(`/jobs/${id}`).then((r) => r.data.job);
export const getMyJobs   = () =>
  api.get('/jobs/my').then((r) => r.data.jobs);
export const createJob   = (body) =>
  api.post('/jobs', body).then((r) => r.data.job);
export const updateJob   = (id, body) =>
  api.patch(`/jobs/${id}`, body).then((r) => r.data.job);
export const deleteJob   = (id) =>
  api.delete(`/jobs/${id}`).then((r) => r.data);
