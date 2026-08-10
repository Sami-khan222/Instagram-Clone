import api from "./api.js";

export const registerUser = async (data) => {
  const res = await api.post("/auth/register", data);
  return res.data.data;
};

export const loginUser = async (data) => {
  const res = await api.post("/auth/login", data);
  return res.data.data;
};

export const logoutUser = async () => {
  const res = await api.post("/auth/logout");
  return res.data;
};

export const getCurrentUser = async () => {
  const res = await api.get("/auth/me");
  return res.data.data;
};
