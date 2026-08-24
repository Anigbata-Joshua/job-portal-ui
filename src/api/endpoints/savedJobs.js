import api from '../client.js';

export const saveJob    = (jobId) =>
  api.post('/saved-jobs', { jobId }).then((r) => r.data);
export const listSaved  = () =>
  api.get('/saved-jobs').then((r) => r.data.savedJobs);
export const unsaveJob  = (jobId) =>
  api.delete(`/saved-jobs/${jobId}`).then((r) => r.data);
