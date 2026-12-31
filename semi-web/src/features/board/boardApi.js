import { api } from "../../api/axios";

export const getBoards = (page) =>
  api.get("/api/boards", { params: { page } }).then((res) => res.data);

export const getBoard = (boardNo) =>
  api.get(`/api/boards/${boardNo}`).then((res) => res.data);

export const deleteBoard = (boardNo) => api.delete(`/api/boards/${boardNo}`);

export const createBoard = (formData) => api.post(`/api/boards`, formData);

export const updateBoard = (boardNo, formData) =>
  api.patch(`/api/boards/${boardNo}`, formData);
