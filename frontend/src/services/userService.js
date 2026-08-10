import api from "./api.js";

export const getUserProfile = async (username) => {
  const res = await api.get(`/users/${username}`);
  return res.data.data;
};

export const updateProfile = async (formData) => {
  const res = await api.put("/users/profile", formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });
  return res.data.data;
};

export const searchUsers = async (query) => {
  const res = await api.get(`/users/search`, { params: { q: query } });
  return res.data.data.users;
};

export const followUser = async (userId) => {
  const res = await api.post(`/users/${userId}/follow`);
  return res.data.data;
};

export const unfollowUser = async (userId) => {
  const res = await api.post(`/users/${userId}/unfollow`);
  return res.data.data;
};
