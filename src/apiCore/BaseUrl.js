import axios from "axios";

// const api_baseURL = "http://react.genzuni.website";
// const api_baseURL = "http://188.121.104.25:3001";
const api_baseURL = "http://162.19.253.202:3001";

const apiClient = axios.create({
  baseURL: api_baseURL,
});

apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

apiClient.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    if (error.response?.status === 401) {
      console.warn("Unauthorized - removing token");
      localStorage.removeItem("token");
    }

    if (error.response?.status >= 400 && error.response?.status <= 500) {
      console.warn("Server error");
    }

    return Promise.reject(error);
  },
);

export default apiClient;
