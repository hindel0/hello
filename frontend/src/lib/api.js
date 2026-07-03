import axios from 'axios';

/**
 * Centralized Axios instance.
 * - Automatically attaches the JWT token from localStorage to every request.
 * - Intercepts 401 responses and clears stale tokens so the UI can redirect to /login.
 */
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || '/api',
  timeout: 15000,
  headers: { 'Content-Type': 'application/json' },
});

// ── Request interceptor: inject Bearer token ─────────────────────────────────
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers['Authorization'] = `Bearer ${token}`;
    }
    if (config.data instanceof FormData) {
      delete config.headers['Content-Type'];
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// ── Response interceptor: handle token expiry ────────────────────────────────
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Token invalid or expired — clean up and let the UI handle redirect
      localStorage.removeItem('token');
      delete axios.defaults.headers.common['Authorization'];
      // Dispatch a custom event so AuthContext can react without circular imports
      window.dispatchEvent(new Event('auth:logout'));
    }
    return Promise.reject(error);
  }
);

export default api;
