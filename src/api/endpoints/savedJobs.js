import api from '../client.js';

// Wire body key matches the backend Zod schema (`saveJobSchema`):
//   { job: ObjectId } — schema requires `job`, not `jobId`.
// Sending `jobId` silently 400s on the server.
export const saveJob    = (jobId) =>
  api.post('/saved-jobs', { job: jobId }).then((r) => r.data);
export const listSaved  = () =>
  api.get('/saved-jobs').then((r) => r.data.savedJobs);
export const unsaveJob  = (jobId) =>
  api.delete(`/saved-jobs/${jobId}`).then((r) => r.data);
