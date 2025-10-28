// src/services/api.js
import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

// Create axios instance
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to add JWT token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('access_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor to handle token refresh
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    // If 401 and not already retried, try to refresh token
    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;

      try {
        const refreshToken = localStorage.getItem('refresh_token');
        const response = await axios.post(`${API_BASE_URL}/auth/refresh`, {
          refresh_token: refreshToken,
        });

        const { access_token } = response.data;
        localStorage.setItem('access_token', access_token);

        originalRequest.headers.Authorization = `Bearer ${access_token}`;
        return api(originalRequest);
      } catch (refreshError) {
        // Refresh failed, logout user
        localStorage.removeItem('access_token');
        localStorage.removeItem('refresh_token');
        localStorage.removeItem('user');
        window.location.href = '/login';
        return Promise.reject(refreshError);
      }
    }

    return Promise.reject(error);
  }
);

// ============================================
// Authentication API
// ============================================
export const authAPI = {
  register: (data) => api.post('/auth/register', data),
  login: (data) => api.post('/auth/login', data),
  logout: () => api.post('/auth/logout'),
  getProfile: () => api.get('/auth/profile'),
  updateProfile: (data) => api.put('/auth/profile', data),
  changePassword: (data) => api.post('/auth/change-password', data),
  refreshToken: (refreshToken) => api.post('/auth/refresh', { refresh_token: refreshToken }),
};

// ============================================
// Projects API
// ============================================
export const projectsAPI = {
  getAll: (params) => api.get('/projects', { params }),
  create: (data) => api.post('/projects', data),
  getById: (id) => api.get(`/projects/${id}`),
  update: (id, data) => api.put(`/projects/${id}`, data),
  delete: (id) => api.delete(`/projects/${id}`),
  archive: (id) => api.post(`/projects/${id}/archive`),
  getStats: () => api.get('/projects/stats'),
};

// ============================================
// Reports API
// ============================================
export const reportsAPI = {
  getAll: (params) => api.get('/reports', { params }),
  upload: (formData, onUploadProgress) => {
    return api.post('/reports', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
      onUploadProgress,
    });
  },
  getById: (id) => api.get(`/reports/${id}`),
  update: (id, data) => api.put(`/reports/${id}`, data),
  delete: (id) => api.delete(`/reports/${id}`),
  download: (id) => api.get(`/reports/${id}/download`, { responseType: 'blob' }),
  getStats: () => api.get('/reports/stats'),
};

// ============================================
// Compliance API (AI-Powered)
// ============================================
export const complianceAPI = {
  analyzeReport: (reportId, options = {}) => {
    return api.post(`/compliance/check/${reportId}`, {
      parc_version: options.parcVersion || '2023',
      rules_subset: options.rulesSubset || null,
      force_reanalyze: options.forceReanalyze || false,
    });
  },
  getResults: (params) => api.get('/compliance/results', { params }),
  getResultById: (id) => api.get(`/compliance/results/${id}`),
  getStandards: () => api.get('/compliance/standards'),
  getRules: (version) => api.get(`/compliance/rules/${version}`),
  getStats: () => api.get('/compliance/stats'),
};

// ============================================
// Rules Management API (Admin)
// ============================================
export const rulesAPI = {
  getAll: (version, params) => api.get(`/rules/${version}`, { params }),
  create: (version, data) => api.post(`/rules/${version}`, data),
  getById: (version, ruleId) => api.get(`/rules/${version}/${ruleId}`),
  update: (version, ruleId, data) => api.put(`/rules/${version}/${ruleId}`, data),
  delete: (version, ruleId) => api.delete(`/rules/${version}/${ruleId}`),
  getCategories: () => api.get('/rules/categories'),
  validate: (data) => api.post('/rules/validate', data),
};

// ============================================
// User Management API (Admin)
// ============================================
export const usersAPI = {
  getAll: (params) => api.get('/users', { params }),
  create: (data) => api.post('/users', data),
  getById: (id) => api.get(`/users/${id}`),
  update: (id, data) => api.put(`/users/${id}`, data),
  deactivate: (id) => api.post(`/users/${id}/deactivate`),
  activate: (id) => api.post(`/users/${id}/activate`),
  resetPassword: (id) => api.post(`/users/${id}/reset-password`),
  getStats: () => api.get('/users/stats'),
  getAuditLog: (id, params) => api.get(`/users/${id}/audit-log`, { params }),
};

// ============================================
// Health Check API
// ============================================
export const healthAPI = {
  check: () => api.get('/health'),
};

export default api;