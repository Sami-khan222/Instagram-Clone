import api from "./api.js";

export const getFeed = async (page = 1, limit = 10) => {
  const res = await api.get("/posts", { params: { page, limit } });
  return res.data.data;
};

export const getPostById = async (id) => {
  const res = await api.get(`/posts/${id}`);
  return res.data.data;
};

export const getPostsByUser = async (userId) => {
  const res = await api.get(`/posts/user/${userId}`);
  return res.data.data.posts;
};

export const createPost = async (formData) => {
  const res = await api.post("/posts", formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });
  return res.data.data.post;
};

export const updatePost = async (id, caption) => {
  const res = await api.put(`/posts/${id}`, { caption });
  return res.data.data.post;
};

export const deletePost = async (id) => {
  const res = await api.delete(`/posts/${id}`);
  return res.data;
};

export const likePost = async (id) => {
  const res = await api.post(`/posts/${id}/like`);
  return res.data.data;
};

export const unlikePost = async (id) => {
  const res = await api.post(`/posts/${id}/unlike`);
  return res.data.data;
};
