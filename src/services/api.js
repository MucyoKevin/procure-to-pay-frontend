import axios from 'axios';
import { getToken, removeToken } from './auth';

// Create axios instance with base configuration
const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'https://procure-to-pay-figp.onrender.com/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to add auth token
api.interceptors.request.use(
  (config) => {
    const token = getToken();
    // Don't add auth token for login endpoint
    if (token && !config.url?.includes('/auth/token/')) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor to handle errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response) {
      // Don't redirect on 401 for login endpoint
      const isLoginEndpoint = error.config?.url?.includes('/auth/token/');
      
      // Handle 401 Unauthorized - token expired or invalid
      if (error.response.status === 401 && !isLoginEndpoint) {
        removeToken();
        // Only redirect if not already on login page
        if (window.location.pathname !== '/login') {
          window.location.href = '/login';
        }
      }
      
      // Handle 403 Forbidden - insufficient permissions
      if (error.response.status === 403) {
        console.error('Access forbidden:', error.response.data);
      }
    }
    
    return Promise.reject(error);
  }
);

export default api;

