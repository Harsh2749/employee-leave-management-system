// src/utils/auth.js
// Utility functions for authentication

// Get token from localStorage
export function getToken() {
  return localStorage.getItem("token");
}

// Get user role from localStorage
export function getRole() {
  return localStorage.getItem("role");
}

// Remove token and role (logout)
export function logout() {
  localStorage.removeItem("token");
  localStorage.removeItem("role");
}
