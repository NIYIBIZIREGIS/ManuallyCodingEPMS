import axios from "axios";

const BASE_URI = "http://localhost:5000/api";

const api = axios.create({
  baseURL: BASE_URI,
  headers: {
    "Content-Type": "application/json"
  }
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default api;
export { BASE_URI };
