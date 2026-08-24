import api from '../client.js';

export const scheduleInterview = (body) =>
  api.post('/interviews', body).then((r) => r.data.interview);

export const getMyInterviews = () =>
  api.get('/interviews/my').then((r) => r.data.interviews);

export const getCompanyInterviews = () =>
  api.get('/interviews/company').then((r) => r.data.interviews);

export const setInterviewStatus = (id, status) =>
  api.patch(`/interviews/${id}/status`, { status }).then((r) => r.data);

export const submitInterviewFeedback = (id, body) =>
  api.patch(`/interviews/${id}/feedback`, body).then((r) => r.data);
