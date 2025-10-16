import axios from "axios";

const BASE_URL = "http://localhost:8000";

const API = axios.create({
  baseURL: BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

// Request interceptor to add auth token if available
API.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("authToken");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor for common error handling
API.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem("authToken");
      window.location.href = "/login";
    }
    return Promise.reject(error);
  }
);

// Core API call function
export const callApi = async ({ endpoint, method = "GET", body = null, params = null }) => {
  try {
    const response = await API({
      url: endpoint,
      method,
      data: body,
      params,
    });
    return response;
  } catch (error) {
    throw error;
  }
};

export default API;