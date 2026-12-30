import { api } from "../../api/axios";

export const signUp = (member) => api.post("/api/members", member);

export const login = (member) => api.post("/api/auth/login", member);

export const getMe = () => api.get("/api/members/me");

export const changePassword = (form) => api.patch("api/members", form);

export const deleteAccount = (password) =>
  api.delete("/api/members", { data: { password } });
