import api from './api'

export const ticketService = {
  getTickets: async () => api.get('/tickets'),
  createTicket: async (ticketData) => api.post('/tickets', ticketData),
  updateTicket: async (id, ticketData) => api.put(`/tickets/${id}`, ticketData),
}

export default ticketService
