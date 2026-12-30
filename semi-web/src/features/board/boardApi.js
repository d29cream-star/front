import { api } from "../../api/axios";

export const getBoards = (page) =>
  api.get("/api/boards", { params: { page } }).then((res) => res.data);

export const getBoard = (boardNo) =>
  api.get(`/api/boards/${boardNo}`).then((res) => res.data);

export const deleteBoard = (boardNo) => api.delete("/api/boards/${boardNo}");
