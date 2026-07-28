import api from './api'

export const chatService = {
  sendMessage: async (payload) => api.post('/chat/messages', payload),
  getMessages: async (conversationId) => api.get(`/chat/messages/${conversationId}`),
  getConversationHistory: async () => api.get('/chat/conversations'),
}

export default chatService
