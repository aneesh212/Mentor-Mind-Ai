import axios from "axios";

const apiBaseUrl = import.meta.env.VITE_API_URL?.replace(/\/+$/, "");

const API = axios.create({
  baseURL: apiBaseUrl
    ? apiBaseUrl.endsWith("/api")
      ? apiBaseUrl
      : `${apiBaseUrl}/api`
    : "http://localhost:5000/api",
});

API.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const chatWithSofia = async (message) => {
  const response = await API.post("/chat/sofia", { message });
  return response.data;
};

export default API;