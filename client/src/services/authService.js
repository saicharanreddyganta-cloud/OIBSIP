import API from './api.js';

export const authService = {
  register: async (data) => {
    const response = await API.post('/auth/register', data);
    return response.data;
  },

  verifyEmail: async (token) => {
    const response = await API.post('/auth/verify-email', { token });
    return response.data;
  },

  login: async (email, password, role = 'USER') => {
    const response = await API.post('/auth/login', { email, password, role });
    return response.data;
  },

  logout: async () => {
    const response = await API.post('/auth/logout');
    return response.data;
  },

  forgotPassword: async (email) => {
    const response = await API.post('/auth/forgot-password', { email });
    return response.data;
  },

  resetPassword: async (token, password) => {
    const response = await API.post('/auth/reset-password', { token, password });
    return response.data;
  },
};
