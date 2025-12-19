// src/api/axios.js
// Axios instance for API calls with base URL and JWT token handling

import axios from "axios";

// Create axios instance with base URL from environment variable
const api = axios.create({
  baseURL: process.env.REACT_APP_API_BASE_URL,
});

// Request interceptor to add JWT token to Authorization header (if exists)
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token"); // JWT stored after login/signup
    if (token) {
      config.headers.Authorization = `Bearer ${token}`; // Add Bearer token
    }
    return config;
  },
  (error) => Promise.reject(error)
);

export default api;
