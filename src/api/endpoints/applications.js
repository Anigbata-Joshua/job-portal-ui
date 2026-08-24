import api from '../client.js';

// Wire body keys match the backend Zod schema (`applyToJobSchema`):
//   { job, resume, coverLetter? } — schema requires `job` and `resume`,
// not `jobId`/`resumeId`. Sending the long names silently 400s.
export const applyToJob = ({ jobId, resumeId, coverLetter }) =>
  api.post('/applications', { job: jobId, resume: resumeId, coverLetter }).then((r) => r.data.application);

export const getMyApplications = () =>
  api.get('/applications/my').then((r) => r.data.applications);

export const withdrawApplication = (id) =>
  api.patch(`/applications/${id}/withdraw`).then((r) => r.data);

export const getApplicantsForJob = (jobId) =>
  api.get(`/applications/job/${jobId}`).then((r) => r.data.applications);

export const setApplicationStatus = (id, status, note) =>
  api.patch(`/applications/${id}/status`, { status, note }).then((r) => r.data);
