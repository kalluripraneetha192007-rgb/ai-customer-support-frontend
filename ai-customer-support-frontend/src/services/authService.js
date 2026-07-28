import api from './api'

export const authService = {
  login: async (credentials) => api.post('/auth/login', credentials),
  register: async (userData) => api.post('/auth/register', userData),
  logout: async () => api.post('/auth/logout'),
}

export default authService
