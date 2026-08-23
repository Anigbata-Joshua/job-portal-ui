import axios from 'axios';

// Point this at your running API — defaults to the local dev server.
// Override with a .env file: VITE_API_URL=http://localhost:5000/api
const baseURL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const api = axios.create({ baseURL });

// Attach the stored access token to every request automatically.
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('accessToken');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// If a request comes back 401 (expired/invalid token), clear the stored
// session so the app falls back to the login screen instead of getting
// stuck in a broken, half-authenticated state.
api.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err.response?.status === 401) {
      localStorage.removeItem('accessToken');
      localStorage.removeItem('user');
    }
    return Promise.reject(err);
  }
);

// Small helper so every page can pull a readable message out of any
// error shape the API sends back, instead of repeating this everywhere.
export const errorMessage = (err) =>
  err.response?.data?.message || err.message || 'Something went wrong';

export default api;
