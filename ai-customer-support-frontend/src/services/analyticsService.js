import api from './api'

export const analyticsService = {
  getOverview: async () => api.get('/analytics/overview'),
  getTrends: async () => api.get('/analytics/trends'),
  getSatisfaction: async () => api.get('/analytics/satisfaction'),
}

export default analyticsService
