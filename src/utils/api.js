import axios from "axios";

// Axios instance
const api = axios.create({
  baseURL: "/api",
  withCredentials: true,
});

// Interceptor for global error handling
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Not authorized → redirect to login
      window.location.href = "/login";
    }
    return Promise.reject(error);
  }
);

export default api;