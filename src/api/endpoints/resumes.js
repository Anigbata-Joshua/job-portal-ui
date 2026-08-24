import api from '../client.js';

export const listMyResumes = () =>
  api.get('/resumes/my').then((r) => r.data.resumes);

// FormData POST — caller builds the FormData (file + title + summary + skills + isDefault)
export const uploadResume = (formData) =>
  api.post('/resumes', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  }).then((r) => r.data.resume);

export const setDefaultResume = (id) =>
  api.patch(`/resumes/${id}/default`).then((r) => r.data);

export const deleteResume = (id) =>
  api.delete(`/resumes/${id}`).then((r) => r.data);
