import axois from "axios";
const API_URL = import.meta.env.API_URL ?? "http://localhost:8011";

export const api = axois.create({
  baseURL: API_URL,
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("accessToken");

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});
