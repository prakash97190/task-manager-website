import axios from "axios";

const api = axios.create({
  baseURL: "https://task-manager-website-1-f2yh.onrender.com/api",
});

export default api;