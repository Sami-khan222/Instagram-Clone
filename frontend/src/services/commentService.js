import api from "./api.js";

export const addComment = async (postId, text) => {
  const res = await api.post(`/posts/${postId}/comment`, { text });
  return res.data.data.comment;
};

export const deleteComment = async (commentId) => {
  const res = await api.delete(`/comments/${commentId}`);
  return res.data;
};
