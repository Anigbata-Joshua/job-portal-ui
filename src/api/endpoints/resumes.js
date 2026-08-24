import api from '../client.js';

export const listMyResumes = () =>
  api.get('/resumes/my').then((r) => r.data.resumes);

// Multipart upload. We let axios + the browser set the Content-Type
// automatically (which includes the required `boundary=...` parameter).
// Setting it to a bare 'multipart/form-data' here would strip the boundary
// and make the request fail to parse on the server.
export const uploadResume = (formData) =>
  api.post('/resumes', formData).then((r) => r.data.resume);

export const setDefaultResume = (id) =>
  api.patch(`/resumes/${id}/default`).then((r) => r.data);

export const deleteResume = (id) =>
  api.delete(`/resumes/${id}`).then((r) => r.data);
