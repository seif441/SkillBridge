import axios from "axios";
import { getAuthToken } from "../helpers/auth.jsx";

const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "https://localhost:7026/api",
});

apiClient.interceptors.request.use(
  (config) => {
    const token = getAuthToken();
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

export default apiClient;