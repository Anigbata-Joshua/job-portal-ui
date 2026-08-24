import api from '../client.js';

export const searchJobs  = (params) =>
  api.get('/jobs', { params }).then((r) => r.data.jobs);
export const getJob      = (id) =>
  api.get(`/jobs/${id}`).then((r) => r.data.job);
// TODO(api): backend has no GET /api/jobs/my. Today this hits the public
// listing (status='open') which is wrong for an employer's own postings.
// Until the backend adds the owner-scoped endpoint, callers will see the
// wrong set — currently only the employer's stat count is affected.
export const getMyJobs   = () =>
  api.get('/jobs').then((r) => r.data.jobs);
export const createJob   = (body) =>
  api.post('/jobs', body).then((r) => r.data.job);
export const updateJob   = (id, body) =>
  api.patch(`/jobs/${id}`, body).then((r) => r.data.job);
export const deleteJob   = (id) =>
  api.delete(`/jobs/${id}`).then((r) => r.data);
