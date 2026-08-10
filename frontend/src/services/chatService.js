import api from "./api.js";

export const getConversations = async () => {
  const res = await api.get("/chat/conversations");
  return res.data.data.conversations;
};

export const getOrCreateConversation = async (userId) => {
  const res = await api.post(`/chat/conversations/${userId}`);
  return res.data.data.conversation;
};

export const getMessages = async (conversationId, page = 1) => {
  const res = await api.get(`/chat/conversations/${conversationId}/messages`, {
    params: { page, limit: 30 },
  });
  return res.data.data;
};

export const sendMessage = async (conversationId, text) => {
  const res = await api.post(`/chat/conversations/${conversationId}/messages`, { text });
  return res.data.data.message;
};
