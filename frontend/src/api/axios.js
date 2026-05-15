import axios from 'axios';

// Create a custom axios instance with your backend URL
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
});

// Before EVERY request, automatically attach the JWT token
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export default api;