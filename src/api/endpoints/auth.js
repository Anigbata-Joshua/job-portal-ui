import api from '../client.js';

export const register = (body) => api.post('/auth/register', body).then((r) => r.data);
export const login    = (body) => api.post('/auth/login', body).then((r) => r.data);
export const refresh  = (refreshToken) =>
  api.post('/auth/refresh', { refreshToken }).then((r) => r.data);
