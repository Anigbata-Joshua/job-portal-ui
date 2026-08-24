import axios from 'axios';

const baseURL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const api = axios.create({ baseURL });

// Attach the stored access token to every request automatically.
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('accessToken');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// Centralized 401 handling: a single place that knows "session is dead,
// log out, route to /auth". Pages don't repeat this.
api.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err.response?.status === 401) {
      localStorage.removeItem('accessToken');
      localStorage.removeItem('user');
      // Hard navigation to /auth — runs once per 401, not per page.
      if (typeof window !== 'undefined' && window.location.pathname !== '/auth') {
        window.location.assign('/auth');
      }
    }
    return Promise.reject(err);
  }
);

// Pull a readable message out of any error shape the API sends back.
export const errorMessage = (err) =>
  err.response?.data?.message || err.message || 'Something went wrong';

export default api;
