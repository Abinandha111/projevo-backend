
import axios from "axios";

const API = axios.create({
  baseURL: "https://projevo-backend.onrender.com"
});

// Attach token to every request
API.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

// Handle expired or invalid token
API.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      const requestUrl = error.config?.url || "";

      // Don't redirect for login/register authentication failures
      const isAuthRequest =
        requestUrl.includes("/login") ||
        requestUrl.includes("/register");

      if (!isAuthRequest) {
        localStorage.removeItem("token");
        window.location.replace("/login");
      }
    }

    return Promise.reject(error);
  }
);

export default API;
