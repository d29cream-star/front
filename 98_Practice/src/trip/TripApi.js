import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:8010",
});

export const getTrips = (pageNo) =>
  api.get("trips", { params: { pageNo } }).then((res) => {
    console.log(res);
    return res.data;
  });
